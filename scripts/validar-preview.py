from pathlib import Path
import json, re, shutil
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
import xml.etree.ElementTree as ET

root = Path.cwd()
out = root / 'preview-build'
assert not out.exists(), 'Diretório de build já existe'
data = json.loads((root/'assets/catalogo-v1.js').read_text().strip().removeprefix('window.GEB_CATALOGO=').removesuffix(';'))
access = json.loads(re.search(r'const offers = (\{[\s\S]*?\n\});', (root/'assets/acesso-v1.js').read_text()).group(1))
assert len(data) == 82 and len({p['slug'] for p in data}) == len(data)
assert set(access) == {p['slug'] for p in data}
assert all(not c['enabled'] and c['mode']=='free' and not c['url'] for c in access.values()), 'Prévia não pode liberar arquivos'
paths = ['index.html', 'assets/geb-livros.png', 'assets/lp-v1.css', 'assets/catalogo-v1.js', 'assets/catalogo-ui.js', 'assets/acesso-v1.js', 'homologacao/lps/index.html']
for p in data:
    slug = p['slug']
    assert re.fullmatch(r'[a-z0-9-]+', slug)
    html = f'livro/{slug}/index.html'
    cover = f'assets/capas/{slug}.svg'
    content = (root/html).read_text()
    assert f'data-product="{slug}"' in content and 'GRATUITO HOJE' in content and 'noindex,nofollow' in content
    assert f'R$ {p["price"]}' in content and access[slug]['price'] == f'R$ {p["price"]}'
    assert cover in content
    ET.parse(root/cover)
    paths += [html, cover]
for path in paths:
    dest = out/path
    dest.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(root/path, dest)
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
