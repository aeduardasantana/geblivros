from pathlib import Path
import json, re, shutil, base64, io, sys
from html import escape
from PIL import Image, ImageDraw, ImageFont
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
import xml.etree.ElementTree as ET

root = Path.cwd()
production = '--production' in sys.argv
out = root / ('production-build' if production else 'preview-build')
assert not out.exists(), 'Diretório de build já existe'
data = json.loads((root/'assets/catalogo-v1.js').read_text().strip().removeprefix('window.GEB_CATALOGO=').removesuffix(';'))
access = json.loads(re.search(r'const offers = (\{[\s\S]*?\n\});', (root/'assets/acesso-v1.js').read_text()).group(1))
assert data and len({p['slug'] for p in data}) == len(data)
assert set(access) == {p['slug'] for p in data}
assert all(not c['enabled'] and c['mode']=='coming_soon' and not c['url'] for c in access.values()), 'Prévia não pode liberar arquivos'
paths = ['index.html', 'assets/geb-livros.png', 'assets/lp-v1.css', 'assets/catalogo-v1.js', 'assets/catalogo-ui.js', 'assets/acesso-v1.js', 'homologacao/lps/index.html']
for p in data:
    slug = p['slug']
    assert re.fullmatch(r'[a-z0-9-]+', slug)
    html = f'livro/{slug}/index.html'
    cover = f'assets/capas/{slug}.svg'
    content = (root/html).read_text()
    assert f'data-product="{slug}"' in content and 'data-access' in content and 'noindex,nofollow' in content
    assert f'R$ {p["price"]}' in content and access[slug]['price'] == f'R$ {p["price"]}'
    assert cover in content
    ET.parse(root/cover)
    paths += [html, cover]
for path in paths:
    dest = out/path
    dest.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(root/path, dest)
    if path.startswith('livro/') and path.endswith('/index.html'):
        content = dest.read_text()
        content, count = re.subn(r'(<button\b[^>]*\bdata-access\b[^>]*>)[^<]*(</button>)', r'\g<1>DISPONÍVEL EM BREVE\g<2>', content)
        assert count == 2, (path, 'CTAs esperados', count)
        assert 'GRATUITO HOJE' not in content, (path, 'CTA antigo')
        dest.write_text(content)
# Normalizar a marca na cópia de publicação, sem modificar o original.
logo = out/'assets/geb-livros.png'
raw = logo.read_bytes()
candidates = [raw]
try:
    candidate = raw.strip()
    if candidate.startswith(b'data:image/'):
        candidate = candidate.split(b',', 1)[1]
    candidates.append(base64.b64decode(b''.join(candidate.split()), validate=True))
except (ValueError, IndexError):
    pass
normalized = None
for candidate in candidates:
    try:
        with Image.open(io.BytesIO(candidate)) as im:
            im.load()
            normalized = im.convert('RGBA')
            print('Marca original recuperada:', im.format, im.size)
            break
    except (OSError, ValueError):
        continue
if normalized is None:
    print('::warning::Marca original ilegível; usando identificação tipográfica provisória, não a marca oficial.')
    normalized = Image.new('RGBA', (720, 220), (0,0,0,0))
    draw = ImageDraw.Draw(normalized)
    font_dir = Path('/usr/share/fonts/truetype/dejavu')
    bold = ImageFont.truetype(str(font_dir/'DejaVuSans-Bold.ttf'), 96)
    serif = ImageFont.truetype(str(font_dir/'DejaVuSerif.ttf'), 80)
    draw.rectangle((16,18,704,28), fill='#d5f75d')
    draw.text((20,52), 'GEB', font=bold, fill='#0c1020')
    draw.text((275,61), 'Livros', font=serif, fill='#0c1020')
normalized.save(logo, format='PNG')
with Image.open(logo) as verified:
    assert verified.format == 'PNG'
    verified.verify()


# Gera navegação estática e SEO a partir do catálogo; não depende de JS.
domain = 'https://geblivros.grupoeduardabispo.com.br'
indexable = set(json.loads((root/'config/seo-indexavel.json').read_text()))
assert indexable <= {p['slug'] for p in data}
def write(relative, content):
    path = out/relative
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content, encoding='utf-8')
def meta(content, canonical, description, title, indexed):
    robot = 'index,follow' if indexed else 'noindex,follow'
    content, n = re.subn(r'<meta name="robots" content="[^"]+">', f'<meta name="robots" content="{robot}">', content)
    assert n == 1
    content = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="'+escape(description, quote=True)+'">', content, count=1)
    tags = '<link rel="canonical" href="'+canonical+'"><meta property="og:type" content="website"><meta property="og:title" content="'+escape(title, quote=True)+'"><meta property="og:description" content="'+escape(description, quote=True)+'"><meta property="og:url" content="'+canonical+'">'
    return content.replace('</head>', tags+'</head>', 1)
def card(p, prefix):
    return '<li><a href="'+prefix+'livro/'+p['slug']+'/">'+escape(p['title'])+'</a> · '+escape(p['category'])+' · R$ '+escape(p['price'])+'</li>'
groups = {}
for p in data:
    groups.setdefault(p['collection'], []).append(p)
directory = ''.join('<section><h2>'+escape(k)+'</h2><ul>'+''.join(card(p,'../') for p in sorted(v,key=lambda x:x['title'].casefold()))+'</ul></section>' for k,v in sorted(groups.items()))
directory_page = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="description" content="Catálogo de leituras do GEB Livros, organizado por coleção."><title>Acervo completo | GEB Livros</title><style>body{max-width:950px;margin:0 auto;padding:30px 20px;background:#f7f2ea;color:#0d1020;font:16px/1.65 Arial,sans-serif}a{color:inherit}h1{font:700 42px Georgia,serif}li{padding:5px 0}section{margin:32px 0}img{width:145px}a:focus-visible{outline:3px solid #8474ff}</style></head><body><header><a href="../"><img src="../assets/geb-livros.png" alt="GEB Livros"></a></header><main><h1>Acervo completo</h1><p>Explore nossas coleções. Os materiais estão em preparação; consulte cada página para conhecer sua proposta e condição de acesso.</p>'+directory+'</main><footer><a href="../">Voltar à livraria</a></footer></body></html>'
if production:
    directory_page = meta(directory_page, domain+'/acervo/', 'Catálogo de livros digitais e materiais de leitura do GEB Livros, por coleção e tema.','Acervo completo | GEB Livros',True)
write('acervo/index.html', directory_page)
home = (out/'index.html').read_text()
home = home.replace('<noscript>', '<p><a href="acervo/" style="text-decoration:underline;font-weight:700">Ver índice completo de títulos</a></p><noscript>', 1)
if production:
    home = re.sub(r'Ambiente de homologação: .*?Os materiais estão em preparação e serão disponibilizados em breve\.', 'Acervo em expansão. Os materiais estão em preparação e serão disponibilizados em breve.',home,count=1)
    home = meta(home,domain+'/', 'GEB Livros: explore livros digitais e materiais sobre relacionamentos, desenvolvimento pessoal, finanças, liderança e espiritualidade.', 'GEB Livros | Leitura que move ideias',True)
    home = home.replace('homologacao/lps/','acervo/')
write('index.html',home)
for p in data:
    rel = 'livro/'+p['slug']+'/index.html'
    content = (out/rel).read_text()
    matches = [q for q in data if q['slug'] != p['slug'] and not q.get('duplicate') and q['category']==p['category']]
    matches.sort(key=lambda q:(q['slug'] not in indexable,q['title'].casefold()))
    if not matches:
        matches = [q for q in data if q['slug'] != p['slug'] and q['collection']==p['collection'] and not q.get('duplicate')][:3]
    related = '<section class="wrap faq"><h2>Leituras relacionadas</h2><ul>'+''.join(card(q,'../../') for q in matches[:3])+'</ul><p><a href="../../acervo/" style="text-decoration:underline">Explorar todos os títulos</a></p></section>'
    content = content.replace('</main>',related+'</main>',1).replace('../../homologacao/lps/','../../acervo/').replace('Voltar às prévias','Voltar ao acervo')
    if production:
        content = content.replace('PRÉVIA EDITORIAL · Acesso em preparação','DISPONÍVEL EM BREVE').replace('GEB Livros · Prévia editorial','GEB Livros · Acervo digital')
        desc = p['title']+' — '+p['hook']+' Conheça a proposta de leitura e acompanhe a disponibilização no GEB Livros.'
        content = meta(content,domain+'/livro/'+p['slug']+'/',desc,p['title']+' | GEB Livros',p['slug'] in indexable)
    write(rel,content)
if production:
    urls = [domain+'/',domain+'/acervo/']+[domain+'/livro/'+p['slug']+'/' for p in data if p['slug'] in indexable]
    write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + ''.join('<url><loc>'+escape(u)+'</loc></url>' for u in urls)+'</urlset>\n')
    write('robots.txt','User-agent: *\nAllow: /\nSitemap: '+domain+'/sitemap.xml\n')
    # Mantém os endereços legados sem links fictícios de compra.
    for path, prefix in [('mapa/index.html','../'),('livro/modelo/index.html','../../')]:
        write(path,'<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="robots" content="noindex,follow"><meta name="viewport" content="width=device-width,initial-scale=1"><title>GEB Livros — Acervo</title></head><body><h1>Conheça o acervo do GEB Livros</h1><p><a href="'+prefix+'acervo/">Acessar catálogo completo</a></p></body></html>')
    assert len(ET.parse(out/'sitemap.xml').getroot()) == len(indexable)+2
    assert all('noindex,follow' in (out/'livro'/p['slug']/'index.html').read_text() for p in data if p['slug'] not in indexable)
    print(f'SEO: {len(urls)} URLs no sitemap; {len(data)-len(indexable)} LPs aguardam revisão antes de indexação.')

class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
    def handle_starttag(self, tag, attrs):
        for k,v in attrs:
            if k in ('href','src') and v:
                self.links.append(v)
for path in out.rglob('*.html'):
    parser = Links()
    parser.feed(path.read_text())
    for link in parser.links:
        u = urlsplit(link)
        if u.scheme or u.netloc or not u.path: continue
        assert not u.path.startswith('/'), (path, link, 'link absoluto')
        target = (path.parent/unquote(u.path)).resolve()
        assert target.is_relative_to(out.resolve()), (path, link, 'fora da prévia')
        if target.is_dir(): target /= 'index.html'
        assert target.exists(), (path, link, 'destino ausente')
print(f'OK: {len(data)} LPs, {len(data)} capas e {len(paths)} arquivos de frontend; nenhum download ativo.')
