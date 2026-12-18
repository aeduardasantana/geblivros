import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {createCheckout} from './server.mjs';

test('pedido exige confirmação, valor correto e sessão; suspensão bloqueia acesso',async()=>{
  const dir=mkdtempSync(join(tmpdir(),'geb-checkout-'));
  const pdf=join(dir,'test.pdf'), bytes=Buffer.from('%PDF-1.4\nfixture');
  writeFileSync(pdf,bytes);
  let order, check={success:true,paid:false,amount:990};
  const provider={create:async data=>{order=data.order_nsu;assert.equal(data.items[0].price,990);return {url:'https://buy.infinitepay.io/test'};},verify:async()=>check};
  const origin='https://geblivros.grupoeduardabispo.com.br';
  const app=createCheckout({enabled:true,origin,provider,catalog:{'282':{approved:true,title:'Teste',priceCents:990,pdf,sha256:createHash('sha256').update(bytes).digest('hex')}}});
  await new Promise(r=>app.server.listen(0,'127.0.0.1',r));
  const base='http://127.0.0.1:'+app.server.address().port;
  const req=(path,opts={})=>fetch(base+path,{redirect:'manual',...opts});
  try {
    assert.equal((await req('/checkout-api/start?product=282')).status,200);
    assert.equal((await req('/checkout-api/orders',{method:'POST',body:'product=282'})).status,403);
    const result=await req('/checkout-api/orders',{method:'POST',headers:{origin,'content-type':'application/x-www-form-urlencoded'},body:'product=282&price=1'});
    assert.equal(result.status,303);
    const cookie=result.headers.get('set-cookie').split(';')[0];
    const ret='/checkout-api/return?'+new URLSearchParams({order_nsu:order,transaction_nsu:'tx1',slug:'slug1'});
    const dl='/checkout-api/download?order='+order;
    assert.equal((await req(ret)).status,409);
    check={success:true,paid:true,amount:1};
    assert.equal((await req(ret)).status,409);
    check={success:true,paid:true,amount:990,paid_amount:1000};
    assert.equal((await req(ret)).status,303);
    assert.equal((await req(dl)).status,403);
    assert.equal((await req(dl,{headers:{cookie}})).status,200);
    app.db.prepare('UPDATE orders SET revoked=1 WHERE id=?').run(order);
    assert.equal((await req(dl,{headers:{cookie}})).status,409);
  } finally {await new Promise(r=>app.server.close(r));app.close();rmSync(dir,{recursive:true,force:true});}
});
test('checkout desativado por padrão',async()=>{
 const app=createCheckout({});
 await new Promise(r=>app.server.listen(0,'127.0.0.1',r));
 try {assert.equal((await fetch('http://127.0.0.1:'+app.server.address().port+'/checkout-api/start?product=282')).status,503);}
 finally {await new Promise(r=>app.server.close(r));app.close();}
});
