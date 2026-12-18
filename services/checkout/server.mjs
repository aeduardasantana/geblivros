import http from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import { randomBytes, randomUUID, createHash, timingSafeEqual } from 'node:crypto';
import { readFileSync, statSync, chmodSync, existsSync, createReadStream } from 'node:fs';
import { resolve, relative } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const hash = value => createHash('sha256').update(value).digest('hex');
const root = fileURLToPath(new URL('../../', import.meta.url));
const privatePath = path => {
  if (!path || !path.startsWith('/')) throw new Error('Absolute private path required');
  const rel = relative(root, resolve(path));
  if (!rel.startsWith('../')) throw new Error('Private files must be outside repository');
  return path;
};
const bounded = (s, max = 150) => typeof s === 'string' && s.length > 0 && s.length <= max && /^[a-zA-Z0-9_-]+$/.test(s);
const equal = (a,b) => typeof a === 'string' && typeof b === 'string' && a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));
const escape = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function body(req) {
  let n = 0; const chunks = [];
  for await (const chunk of req) { n += chunk.length; if (n > 16384) throw new Error('body too large'); chunks.push(chunk); }
  return Buffer.concat(chunks).toString('utf8');
}
export function infinitePay({handle, apiKey}) {
  async function post(path, payload) {
    const response = await fetch('https://api.checkout.infinitepay.io/' + path, {
      method:'POST', headers:{'content-type':'application/json','X-Api-Key':apiKey},
      body:JSON.stringify({handle,...payload}), signal:AbortSignal.timeout(12000)
    });
    if (!response.ok) throw new Error('provider unavailable');
    return response.json();
  }
  return { create: data => post('links', data), verify: data => post('payment_check', data) };
}
export function createCheckout({enabled=false, origin='', catalog={}, dbPath=':memory:', provider=null}) {
  const db = new DatabaseSync(dbPath);
  if (dbPath !== ':memory:') chmodSync(dbPath, 0o600);
  db.exec(`PRAGMA journal_mode=WAL;
    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY, product TEXT NOT NULL, cents INTEGER NOT NULL,
      session_hash TEXT NOT NULL, status TEXT NOT NULL, transaction_id TEXT UNIQUE,
      created INTEGER NOT NULL, revoked INTEGER NOT NULL DEFAULT 0
    );`);
  const get = id => db.prepare('SELECT * FROM orders WHERE id=?').get(id);
  const product = id => {
    const p = catalog[id];
    if (!p || p.approved !== true || !Number.isSafeInteger(p.priceCents) || p.priceCents <= 0 || !p.pdf || !p.sha256) return null;
    return p;
  };
  function validFile(p) {
    try {
      const path = privatePath(p.pdf);
      return statSync(path).isFile() && equal(hash(readFileSync(path)),p.sha256) && readFileSync(path).subarray(0,5).toString() === '%PDF-';
    } catch { return false; }
  }
  async function verify(order, transaction, slug) {
    if (!order || order.revoked || !bounded(transaction) || !bounded(slug)) return false;
    const p = product(order.product);
    if (!p || p.priceCents !== order.cents) return false;
    const result = await provider.verify({order_nsu:order.id,transaction_nsu:transaction,slug});
    if (result.success !== true || result.paid !== true || result.amount !== order.cents) return false;
    try {
      const changed = db.prepare("UPDATE orders SET status='paid',transaction_id=? WHERE id=? AND revoked=0 AND (transaction_id IS NULL OR transaction_id=?)").run(transaction,order.id,transaction);
      return changed.changes === 1;
    } catch { return false; }
  }
  const attempts = new Map();
  const server = http.createServer(async (req,res) => {
    const send = (code,content,type='text/plain; charset=utf-8') => {
      res.writeHead(code,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'none'; form-action 'self'; frame-ancestors 'none'"}); res.end(content);
    };
    const redirect = url => {res.writeHead(303,{'Location':url,'Cache-Control':'no-store'});res.end();};
    try {
      if (!enabled || !provider || !/^https:\/\/[^/]+$/.test(origin)) return send(503,'Checkout indisponível.');
      const url = new URL(req.url,origin);
      if (url.pathname === '/checkout-api/start' && req.method === 'GET') {
        const id = url.searchParams.get('product'); const p = bounded(id) && product(id);
        if (!p || !validFile(p)) return send(404,'Produto indisponível.');
        const price = (p.priceCents/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
        return send(200,`<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Confirmar compra</title><h1>${escape(p.title)}</h1><p>${price}</p><form method="post" action="/checkout-api/orders"><input type="hidden" name="product" value="${escape(id)}"><button>Continuar para pagamento</button></form></html>`,'text/html; charset=utf-8');
      }
      if (url.pathname === '/checkout-api/orders' && req.method === 'POST') {
        if (req.headers.origin !== origin || !req.headers['content-type']?.startsWith('application/x-www-form-urlencoded')) return send(403,'Origem inválida.');
        const ip = req.socket.remoteAddress; const now = Date.now(); const a = attempts.get(ip) || {time:now,count:0};
        if (now-a.time > 60000) {a.time=now;a.count=0;} a.count++; attempts.set(ip,a);
        if (a.count > 30) return send(429,'Tente novamente mais tarde.');
        const id = new URLSearchParams(await body(req)).get('product'); const p = bounded(id) && product(id);
        if (!p || !validFile(p)) return send(404,'Produto indisponível.');
        const order = randomUUID(), token = randomBytes(32).toString('hex');
        db.prepare("INSERT INTO orders(id,product,cents,session_hash,status,created) VALUES(?,?,?,?,'pending',?)").run(order,id,p.priceCents,hash(token),now);
        const link = await provider.create({items:[{description:p.title,price:p.priceCents,quantity:1}],options:{single_payment:true,valid_until:new Date(now+86400000).toISOString()},order_nsu:order,redirect_url:origin+'/checkout-api/return',webhook_url:origin+'/checkout-api/webhook'});
        const target = new URL(link.url);
        if (target.protocol !== 'https:' || !target.hostname.endsWith('.infinitepay.io') || target.username || target.password) throw new Error('invalid payment URL');
        res.setHeader('Set-Cookie',`geb_checkout=${token}; HttpOnly; Secure; SameSite=Lax; Path=/checkout-api; Max-Age=86400`);
        return redirect(target.href);
      }
      if (url.pathname === '/checkout-api/webhook' && req.method === 'POST') {
        const data = JSON.parse(await body(req)); const order = bounded(data.order_nsu) && get(data.order_nsu);
        if (!order) return send(404,'Pedido desconhecido.');
        const ok = await verify(order,data.transaction_nsu,data.slug || data.invoice_slug);
        return send(ok ? 200 : 409,ok ? 'OK' : 'Pagamento não confirmado.');
      }
      if (url.pathname === '/checkout-api/return' && req.method === 'GET') {
        const id = url.searchParams.get('order_nsu'); const order = bounded(id) && get(id);
        if (!order) return send(404,'Pedido desconhecido.');
        const ok = await verify(order,url.searchParams.get('transaction_nsu'),url.searchParams.get('slug'));
        if (!ok) return send(409,'Pagamento ainda não confirmado.');
        return redirect('/checkout-api/pedido?order='+encodeURIComponent(id));
      }
      if (['/checkout-api/pedido','/checkout-api/download'].includes(url.pathname) && req.method === 'GET') {
        const id = url.searchParams.get('order'); const order = bounded(id) && get(id);
        const token = (req.headers.cookie || '').split('; ').find(c=>c.startsWith('geb_checkout='))?.slice(13);
        if (!order || !token || !equal(hash(token),order.session_hash)) return send(403,'Acesso não autorizado.');
        if (order.status !== 'paid' || order.revoked) return send(409,'Pagamento não confirmado ou acesso suspenso.');
        const p = product(order.product); if (!p || !validFile(p)) return send(503,'Arquivo indisponível.');
        if (url.pathname.endsWith('/pedido')) return send(200,`<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Compra confirmada</title><h1>Compra confirmada</h1><a href="/checkout-api/download?order=${escape(id)}">Baixar e-book</a></html>`,'text/html; charset=utf-8');
        res.writeHead(200,{'Content-Type':'application/pdf','Content-Disposition':'attachment; filename="GEB-ebook.pdf"','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
        createReadStream(p.pdf).pipe(res); return;
      }
      return send(404,'Página não encontrada.');
    } catch { if (!res.headersSent) send(502,'Não foi possível concluir a operação.'); else res.end(); }
  });
  return {server, db, close:()=>db.close()};
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const enabled = process.env.GEB_CHECKOUT_ENABLED === '1';
  if (!enabled) { console.error('Checkout desativado. Configure o ambiente privado antes de iniciar.'); process.exit(1); }
  const {GEB_CHECKOUT_ORIGIN:origin, INFINITEPAY_HANDLE:handle, INFINITEPAY_API_KEY:apiKey} = process.env;
  if (!origin || !handle || !apiKey) throw new Error('Configuração privada incompleta.');
  const catalog = JSON.parse(readFileSync(privatePath(process.env.GEB_CHECKOUT_CATALOG),'utf8'));
  const dbPath = privatePath(process.env.GEB_CHECKOUT_DB);
  const app = createCheckout({enabled,origin,catalog,dbPath,provider:infinitePay({handle,apiKey})});
  app.server.listen(Number(process.env.PORT || 3080),'127.0.0.1',()=>console.log('Checkout iniciado em interface local.'));
}
