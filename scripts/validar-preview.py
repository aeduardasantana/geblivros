from pathlib import Path
import json, re, shutil, base64, io, sys, unicodedata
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
assert not any(p['id'].startswith('GBL-LEG-') or p.get('legacy') for p in data), 'Referências de mercado não integram o catálogo comercial'
assert set(access) == {p['slug'] for p in data}
assert all(not c['enabled'] and c['mode']=='coming_soon' and not c['url'] for c in access.values()), 'Prévia não pode liberar arquivos'
paths = ['assets/oferta-v47.css', 'index.html', 'assets/geb-livros.png', 'assets/lp-v1.css', 'assets/catalogo-v1.js', 'assets/catalogo-ui.js', 'assets/acesso-v1.js', 'homologacao/lps/index.html']
for p in data:
    slug = p['slug']
    assert re.fullmatch(r'[a-z0-9-]+', slug)
    html = f'livro/{slug}/index.html'
    cover = f'assets/capas/{slug}.svg'
    content = (root/html).read_text()
    assert f'data-product="{slug}"' in content and 'data-access' in content and 'noindex,nofollow' in content
    currency = p.get('currency', 'BRL')
    language = p.get('language','pt-BR').split('-')[0]
    assert currency == 'BRL' or (currency in ('USD','EUR') and currency == {'en':'USD','es':'EUR'}.get(language,currency)), (slug, 'moeda inválida')
    if p.get('catalogOnly'):
        assert access[slug].get('catalogOnly') and p['price']==access[slug]['price']=='' and 'data-access-price' not in content
        assert cover in content
        ET.parse(root/cover)
        paths += [html, cover]
        continue
    assert re.fullmatch(r'\d+,\d{2}',p['price']), (slug,'preço inválido')
    raw_price = ('US$ '+p['price'].replace(',','.') if currency == 'USD' else '€ '+p['price'] if currency == 'EUR' else 'R$ '+p['price'])
    assert (raw_price in content or p['price']=='0,00') and access[slug]['price'] == raw_price and access[slug].get('currency') == currency, (slug,'preço ou moeda divergente')
    assert cover in content
    ET.parse(root/cover)
    paths += [html, cover]
for path in paths:
    dest = out/path
    dest.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(root/path, dest)
    if path.startswith('livro/') and path.endswith('/index.html'):
        content = dest.read_text()
        lang = re.search(r'<html lang="([^"]+)"',content).group(1).split('-')[0]
        cta = {'en':'BUY','es':'COMPRAR'}.get(lang,'COMPRAR')
        if next(p for p in data if p['slug']==Path(path).parent.name)['price']=='0,00': cta = {'en':'ACCESS FOR FREE','es':'ACCEDER GRATIS'}.get(lang,'ACESSAR GRATUITAMENTE')
        if access[Path(path).parent.name].get('catalogOnly'):
            cta = 'UNAVAILABLE' if lang=='en' else 'INDISPONÍVEL'
        content, count = re.subn(r'(<button\b[^>]*\bdata-access\b[^>]*>)[^<]*(</button>)', lambda m: m.group(1)+cta+m.group(2), content)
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
def display_price(p):
    if p.get('catalogOnly'): return 'Sem oferta'
    if p['price']=='0,00': return 'Gratuito'
    return 'US$ '+p['price'].replace(',','.') if p.get('currency')=='USD' else '€ '+p['price'] if p.get('currency')=='EUR' else 'R$ '+p['price']
def card(p, prefix):
    return '<li><a href="'+prefix+'livro/'+p['slug']+'/">'+escape(p['title'])+'</a> · '+escape(p['category'])+' · '+escape(display_price(p))+'</li>'

# Copy pública: conteúdo comercial estável; bastidores permanecem na governança.
editorial = json.loads((root/'config/copy-publica.json').read_text())
# As páginas com texto próprio mantêm a redação do HTML, sem substituir os textos antigos.
inline = json.loads((root/'config/texto-na-pagina.json').read_text())
assert len(inline) == len(set(inline)) and not set(inline).intersection(editorial)
editorial.update({slug: {'ready':True} for slug in inline})
assert set(editorial) == {p['slug'] for p in data}
def public_copy(content, p):
    return content
    c = editorial[p['slug']]
    if p.get('language','pt-BR').split('-')[0] in ('en','es'): return content
    title = escape(p['title'])
    if p['id'] == 'GBL-CAND-031':
        content = content.replace('Repensando o casamento em crise — edição a conferir',p['title'])
    content = content.replace('Capa conceitual:', 'Capa de').replace('PRÉVIA EDITORIAL · Acesso em preparação','DISPONÍVEL EM BREVE').replace('GEB Livros · Prévia editorial','GEB Livros · Acervo digital')
    content = content.replace('Oferta em preparação. O link de acesso ainda não foi liberado.','Este material estará disponível em breve. Não há cobrança neste momento.')
    content = re.sub(r'(<p data-access-faq>)[^<]*(</p>)', r'\g<1>O acesso ainda não está disponível. Consulte esta página para acompanhar a disponibilidade.\g<2>', content)
    content = re.sub(r'<div class="badges">.*?</div>', '<div class="badges"><span>MATERIAL DIGITAL</span><span>GEB LIVROS</span></div>', content, count=1)
    content = re.sub(r'<details><summary>Qual é (?:a origem do conteúdo|o material de referência)\?</summary>.*?</details>', '<details><summary>Como entro em contato com o GEB Livros?</summary><p>Envie sua mensagem para <a href="mailto:contato@grupoeduardabispo.com.br">contato@grupoeduardabispo.com.br</a>.</p></details>', content, flags=re.S)
    if p.get('id','').startswith('GBL-CAND-') and p['slug'] in editorial and c.get('ready'):
        return content
    if c.get('verified'):
        content = content.replace('Uma apresentação dos assuntos identificados no material original.','Conheça os principais temas abordados nesta leitura.').replace('O original inclui folha de acompanhamento do orçamento e lista de tarefas.','O guia apresenta uma folha de acompanhamento do orçamento e uma lista de tarefas.').replace('presentes no original','').replace('Material previsto','Material digital').replace('Conteúdo identificado','Temas da leitura').replace('Publicação responsável','Disponibilidade').replace('Versão final e condições de acesso serão informadas antes da venda.','A condição de acesso é indicada no botão desta página.').replace('Formato e versão final em conferência','Leitura digital').replace('nesta oferta inicial','').replace('Exemplo ilustrativo de aplicação; não é um planner incluído','Exemplo de aplicação: quatro perguntas para organizar uma meta')
        content = re.sub(r'<small>[^<]*</small>', '', content, count=1)
    else:
        a,ctx,pr = (escape(c[k]) for k in ('audience','context','practice'))
        content = re.sub(r'<p class="lead">.*?</p>', '<p class="lead">'+a+'</p>', content, count=1, flags=re.S)
        # Identifica explicitamente os textos novos como conteúdo da própria página,
        # não como capítulos ou recursos comprovadamente presentes no livro.
        content = re.sub(r'<div class="copy"><p>Uma leitura pode abrir espaço.*?</div>', '<div class="copy"><p>'+ctx+'</p><p>'+a+'</p></div>', content, count=1, flags=re.S)
        content = content.replace('O CONTEÚDO','A LEITURA').replace('Direção editorial proposta','Sobre o tema').replace('Os eixos abaixo orientam a futura apresentação comercial. A conferência do original determinará os entregáveis e o sumário definitivos.','Uma reflexão do GEB Livros para aproximar o tema das escolhas do cotidiano.')
        grid = '<div class="grid-four"><article><b>01 / REFLEXÃO</b><h3>O que considerar</h3><p>'+ctx+'</p></article><article><b>02 / APLICAÇÃO</b><h3>Uma atitude possível</h3><p>'+pr+'</p></article></div>'
        content,n = re.subn(r'<div class="grid-four">.*?</div>', lambda m:grid, content, count=1, flags=re.S)
        assert n==1, p['slug']
        content = content.replace('Material em avaliação. Não promete resultados, não substitui orientação profissional e não inclui ferramentas adicionais ainda não verificadas.','A leitura oferece uma oportunidade de reflexão. Não constitui atendimento individual, nem garante resultados.')
        content = re.sub(r'<div class="editorial-status">.*?</div>','',content,count=1,flags=re.S)
        content = re.sub(r'<div class="offer-list">.*?</div></div>', '<div class="offer-list"><div>Material digital</div><div>Conheça a condição de acesso no botão</div></div>',content,count=1,flags=re.S)
        content = content.replace('<h2>Leia com <em>discernimento.</em></h2>','<h2>Para quem é <em>esta leitura?</em></h2>').replace('A leitura oferece uma oportunidade de reflexão. Não constitui atendimento individual, nem garante resultados.',a+' A leitura não substitui orientação profissional quando necessária.')
    content = content.replace('Voltar às prévias','Voltar ao acervo').replace('../../homologacao/lps/','../../acervo/')
    return content

# Acervo em tabela: HTML rastreável, filtros e ordenação no cabeçalho.
visible = sorted((p for p in data if not p.get('variantOf')),key=lambda p:p['title'].casefold())
def public_type(p):
    # Não anunciar um pacote multimídia ou kit sem conferir seus entregáveis.
    if p.get('pilot') or p.get('legacy') or p['format'].startswith('E-book'):
        return 'E-book'
    return 'Material digital'
def options(values, default):
    return '<option value="">'+escape(default)+'</option>'+''.join('<option value="'+escape(v,quote=True)+'">'+escape(v)+'</option>' for v in sorted(set(values),key=str.casefold))
rows = ''.join('<tr data-price="'+escape(p['price'].replace(',','.'))+'" data-currency="'+escape(p.get('currency','BRL'))+'" data-aliases="'+escape(' '.join(p.get('aliases',[])),quote=True)+'"><td><a href="../livro/'+p['slug']+'/">'+escape(p['title'])+'</a></td><td>'+escape(public_type(p))+'</td><td>'+escape(p['category'])+'</td><td class="money">'+escape(display_price(p))+'</td></tr>' for p in visible)
directory_page = (root/'templates/acervo.html').read_text()
directory_page = directory_page.replace('@@ROWS@@',rows).replace('@@TYPES@@',options([public_type(p) for p in visible],'Todos os tipos')).replace('@@CATEGORIES@@',options([p['category'] for p in visible],'Todas as categorias')).replace('@@COUNT@@',str(len(visible)))
assert '@@' not in directory_page
assert directory_page.count('<tr data-price=') == len(visible)
assert all('href="../livro/'+p['slug']+'/"' in directory_page for p in visible)
if production:
    directory_page = meta(directory_page, domain+'/acervo/', 'Consulte o acervo do GEB Livros por título, tipo, categoria e preço.','Acervo completo | GEB Livros',True)
write('acervo/index.html', directory_page)
write('homologacao/lps/index.html', directory_page.replace('href="../','href="../../').replace('src="../','src="../../').replace('content="index,follow"','content="noindex,nofollow"'))

# Taxonomia pública gerada pelo catálogo, sem manutenção manual do rodapé.
def taxonomy_slug(name):
    return re.sub(r'[^a-z0-9]+','-',unicodedata.normalize('NFKD',name).encode('ascii','ignore').decode().lower()).strip('-')
collection_names = list(dict.fromkeys(['Negócios','Vida','Aprendizagem','Propósito']+[p['collection'] for p in visible]))
category_names = sorted({p['category'] for p in visible} | set(["Fé e espiritualidade"]), key=str.casefold)
for names in (collection_names,category_names):
    assert all(taxonomy_slug(n) for n in names) and len({taxonomy_slug(n) for n in names})==len(names), 'Colisão de endereço de taxonomia'
taxonomy = {'colecoes': [{'name':n,'slug':taxonomy_slug(n),'count':sum(p['collection']==n for p in visible)} for n in collection_names], 'categorias':[{'name':n,'slug':taxonomy_slug(n),'count':sum(p['category']==n for p in visible)} for n in category_names]}
write('assets/taxonomia.json',json.dumps(taxonomy,ensure_ascii=False,indent=2))
shutil.copyfile(root/'assets/navegacao.css',out/'assets/navegacao.css')
nav_urls = []
def navigation_page(title, description, body, prefix, route, indexed=False):
    page = (root/'templates/navegacao.html').read_text().replace('@@ROOT@@',prefix).replace('@@TITLE@@',escape(title)).replace('@@DESCRIPTION@@',escape(description,quote=True)).replace('@@BODY@@',body)
    assert '@@' not in page
    if production:
        page = meta(page,domain+'/'+route+'/',description,title+' | GEB Livros',indexed)
        if indexed: nav_urls.append(domain+'/'+route+'/')
    write(route+'/index.html',page)
def taxonomy_card(item, kind, prefix):
    return '<a class="tax-card" href="'+prefix+kind+'/'+item['slug']+'/"><h2>'+escape(item['name'])+'</h2><span>'+str(item['count'])+(' título' if item['count']==1 else ' títulos')+'</span></a>'
def item_card(p,prefix):
    lang = {'en':'Inglês','es':'Espanhol'}.get(p.get('language','pt-BR').split('-')[0],'Português')
    return '<article class="book-card"><a href="'+prefix+'livro/'+p['slug']+'/"><img src="'+prefix+'assets/capas/'+p['slug']+'.svg" alt="Capa de '+escape(p['title'],quote=True)+'" width="480" height="720" loading="lazy"><div><small>'+escape(p['category'])+' · '+lang+'</small><h2>'+escape(p['title'])+'</h2><p>'+escape(p['hook'])+'</p><strong>'+escape(display_price(p))+'</strong><span>Conhecer material</span></div></a></article>'
for kind, field, hub, label in [('colecao','collection','colecoes','Coleções'),('categoria','category','categorias','Categorias')]:
    entries = taxonomy[hub]
    navigation_page(label,'Explore '+label.lower()+' de livros e materiais digitais do GEB Livros.','<div class="tax-grid">'+''.join(taxonomy_card(e,kind,'../') for e in entries)+'</div>','../',hub,True)
    for e in entries:
        subset = [p for p in visible if p[field]==e['name']]
        body = '<p class="count">'+str(len(subset))+(' título' if len(subset)==1 else ' títulos')+'</p>'
        if kind=='colecao' and subset:
            cats = {p['category'] for p in subset}
            body += '<nav class="chips" aria-label="Categorias desta coleção">'+''.join('<a href="../../categoria/'+taxonomy_slug(c)+'/">'+escape(c)+'</a>' for c in sorted(cats,key=str.casefold))+'</nav>'
        if subset:
            body += '<div class="book-grid">'+''.join(item_card(p,'../../') for p in subset)+'</div>'
        else:
            body += '<p>Não há títulos disponíveis nesta coleção no momento. <a href="../../acervo/">Explore o acervo completo.</a></p>'
        # Evita indexar agrupamentos vazios ou ainda sem conteúdo editorial validado.
        indexed = sum(p['slug'] in indexable for p in subset)>=2
        navigation_page(e['name'],'Conheça os títulos de '+e['name']+' no GEB Livros.',body,'../../',kind+'/'+e['slug'],indexed)
        assert all(('href="../../livro/'+p['slug']+'/"') in (out/kind/e['slug']/'index.html').read_text() for p in subset)
navigation_page('Sobre o GEB Livros','Conheça a proposta do GEB Livros, uma iniciativa do Grupo Eduarda Bispo.','<div class="prose"><h2>Leitura que move ideias</h2><p>O GEB Livros reúne livros, manuais e materiais digitais para ampliar repertório, apoiar escolhas e aproximar conhecimento da prática.</p><p>Explore os títulos por coleção ou categoria. Cada obra possui uma página própria com apresentação, preço e condição de acesso.</p><p>Uma iniciativa do Grupo Eduarda Bispo.</p><p><a href="../acervo/">Conheça o acervo</a></p></div>','../','sobre',True)
navigation_page('Contato','Canal de atendimento do GEB Livros.','<div class="prose"><h2>Fale conosco</h2><p>Para dúvidas sobre materiais, condições de acesso e informações institucionais, escreva para:</p><p><a href="mailto:contato@grupoeduardabispo.com.br">contato@grupoeduardabispo.com.br</a></p><p>Este é o canal de contato do GEB Livros.</p></div>','../','contato',True)
print(f'Taxonomia: {len(collection_names)} coleções, {len(category_names)} categorias, {len(visible)} títulos distintos.')

home = (out/'index.html').read_text()
home = home.replace('Cada obra tem uma página própria. Escolha pelo tema, conheça a proposta editorial e acompanhe a liberação do acesso.','Encontre leituras por tema, conheça os títulos e consulte as condições de acesso.').replace('Uma livraria em expansão · GEB','Livraria digital · GEB').replace('Coleções em construção','Coleções temáticas').replace('seleção sendo organizada','Explore o acervo')
home = home.replace('href="#acervo">Acervo</a>','href="acervo/">Acervo</a>').replace('href="#colecoes">Coleções</a>','href="colecoes/">Coleções</a>').replace('href="#sobre">Manifesto</a>','href="sobre/">Sobre</a>')
for name in collection_names:
    home = home.replace('href="#acervo" data-collection="'+name+'"','href="colecao/'+taxonomy_slug(name)+'/"')
home = home.replace('<div class="catalogue" id="acervo">','<p><a href="categorias/" style="text-decoration:underline;font-weight:700">Explorar todas as categorias</a></p><div class="catalogue" id="acervo">',1)
home = home.replace('<noscript>', '<p><a href="acervo/" style="text-decoration:underline;font-weight:700">Ver índice completo de títulos</a></p><noscript>', 1)
home = re.sub(r'Ambiente de homologação: .*?Os materiais estão em preparação e serão disponibilizados em breve\.', 'Explore nossos títulos. Novos materiais serão disponibilizados em breve.', home, count=1)
if production:
    home = re.sub(r'Ambiente de homologação: .*?Os materiais estão em preparação e serão disponibilizados em breve\.', 'Acervo em expansão. Os materiais estão em preparação e serão disponibilizados em breve.',home,count=1)
    home = meta(home,domain+'/', 'GEB Livros: explore livros digitais e materiais sobre relacionamentos, desenvolvimento pessoal, finanças, liderança e espiritualidade.', 'GEB Livros | Leitura que move ideias',True)
    home = home.replace('homologacao/lps/','acervo/')
write('index.html',home)
for p in data:
    cover = out/'assets'/'capas'/(p['slug']+'.svg')
    svg = cover.read_text().replace('PROPOSTA EDITORIAL','GEB LIVROS').replace('CAPA CONCEITUAL','GEB LIVROS')
    svg = re.sub(r'<text[^>]*>GBL-(?:CAND|LEG)-\d+</text>','',svg)
    if p['id'] == 'GBL-CAND-031':
        svg = (out/'assets'/'capas'/'repensando-o-casamento-em-crise-027.svg').read_text()
    cover.write_text(svg)
    rel = 'livro/'+p['slug']+'/index.html'
    content = public_copy((out/rel).read_text(), p)
    matches = [q for q in visible if q['slug'] != p['slug'] and not q.get('duplicate') and q['category']==p['category']]
    matches.sort(key=lambda q:(q['slug'] not in indexable,q['title'].casefold()))
    if not matches:
        matches = [q for q in visible if q['slug'] != p['slug'] and q['collection']==p['collection'] and not q.get('duplicate')][:3]
    related = '<section class="wrap faq"><h2>Leituras relacionadas</h2><ul>'+''.join(card(q,'../../') for q in matches[:3])+'</ul><p><a href="../../acervo/" style="text-decoration:underline">Explorar todos os títulos</a></p></section>'
    if p.get('language') == 'en': related = '<section class="wrap faq"><h2>Explore the catalog</h2><p><a href="../../acervo/">View all titles</a></p></section>'
    if p.get('language','').split('-')[0] == 'es': related = '<section class="wrap faq"><h2>Explora el catálogo</h2><p><a href="../../acervo/">Ver todos los títulos</a></p></section>'
    lang = p.get('language','pt-BR').split('-')[0]
    cat_label = {'en':'Browse this category','es':'Explorar esta categoría'}.get(lang,'Explorar esta categoria')
    if p in visible:
        related += '<p class="wrap"><a href="../../categoria/'+taxonomy_slug(p['category'])+'/">'+cat_label+'</a></p>'
    content = content.replace('</main>',related+'</main>',1).replace('../../homologacao/lps/','../../acervo/').replace('Voltar às prévias','Voltar ao acervo')
    if production:
        content = content.replace('PRÉVIA EDITORIAL · Acesso em preparação','DISPONÍVEL EM BREVE').replace('GEB Livros · Prévia editorial','GEB Livros · Acervo digital')
        desc = p['title']+' — '+p['hook']+(' Explore this title at GEB Livros.' if p.get('language') == 'en' else ' Descubre este título en GEB Livros.' if p.get('language','').split('-')[0]=='es' else ' Conheça este título e acompanhe sua disponibilidade no GEB Livros.')
        content = meta(content,domain+'/livro/'+p['slug']+'/',desc,p['title']+' | GEB Livros',p['slug'] in indexable)
    if p.get('editionNote'):
        content = content.replace('<main>', '<main><p class="wrap" style="padding-block:16px">'+escape(p['editionNote'])+'</p>',1)
    if p.get('variantOf'):
        original = next(q for q in visible if q['slug']==p['variantOf'])
        target = '../'+original['slug']+'/'
        content = re.sub(r'<main[\s\S]*?</main>', '<main class="wrap" style="padding-block:64px"><h1>'+escape(p['title'])+'</h1><p>Esta edição está agrupada com <a style="text-decoration:underline" href="'+target+'">'+escape(original['title'])+'</a>.</p></main>', content)
        content = content.replace('</head>','<meta http-equiv="refresh" content="0; url='+target+'"></head>')
        if production: content=content.replace(domain+'/livro/'+p['slug']+'/',domain+'/livro/'+original['slug']+'/')
        assert 'data-access-price' not in content
    write(rel,content)
# Endereços publicados equivocadamente: somente aviso neutro, sem preço, capa ou CTA.
retired_routes = json.loads((root/'config/rotas-retiradas.json').read_text())
assert not set(retired_routes) & {p['slug'] for p in data}
for slug in retired_routes:
    assert re.fullmatch(r'[a-z0-9-]+',slug)
    write('livro/'+slug+'/index.html',(root/'livro'/slug/'index.html').read_text())
if production:
    urls = [domain+'/',domain+'/acervo/']+nav_urls+[domain+'/livro/'+p['slug']+'/' for p in data if p['slug'] in indexable]
    write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + ''.join('<url><loc>'+escape(u)+'</loc></url>' for u in urls)+'</urlset>\n')
    write('robots.txt','User-agent: *\nAllow: /\nSitemap: '+domain+'/sitemap.xml\n')
    # Mantém os endereços legados sem links fictícios de compra.
    for path, prefix in [('mapa/index.html','../'),('livro/modelo/index.html','../../')]:
        write(path,'<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="robots" content="noindex,follow"><meta name="viewport" content="width=device-width,initial-scale=1"><title>GEB Livros — Acervo</title></head><body><h1>Conheça o acervo do GEB Livros</h1><p><a href="'+prefix+'acervo/">Acessar catálogo completo</a></p></body></html>')
    assert len(ET.parse(out/'sitemap.xml').getroot()) == len(indexable)+2+len(nav_urls)
    assert all('noindex,follow' in (out/'livro'/p['slug']/'index.html').read_text() for p in data if p['slug'] not in indexable)
    print(f'SEO: {len(urls)} URLs no sitemap; {len(data)-len(indexable)} LPs aguardam revisão antes de indexação.')


# Os mesmos caminhos relativos atendem à raiz e à prévia em subdiretório.
shutil.copyfile(root/'assets/captacao-v1.css', out/'assets/captacao-v1.css')
for relative in ('captacao/index.html', 'captacao/diagnostico-de-produto-digital/index.html',
                 'captacao/checklist-de-copywriting/index.html', 'captacao/mapa-de-conteudo-para-blogs/index.html'):
    text = (root/relative).read_text()
    prefix = '../' * (len(Path(relative).parts)-1)
    text = text.replace('href="/', 'href="'+prefix)
    if production:
        text = text.replace('Prévia de homologação. ', '').replace('Acervo de homologação. ', '')
    assert '<form' not in text.lower()
    write(relative, text)

# Rodapé institucional nas páginas de navegação; LPs preservam o rodapé original.
footer_template = (root/'templates/rodape.html').read_text()
shutil.copyfile(root/'assets/rodape.css', out/'assets/rodape.css')
for page in out.rglob('*.html'):
    parts = page.relative_to(out).parts
    html = page.read_text()
    is_lp = len(parts) == 3 and parts[0] == 'livro' and parts[1] != 'modelo'
    if is_lp:
        assert '<footer' in html and 'class="geb-footer"' not in html, (page,'rodapé minimalista ausente')
    else:
        prefix = '../'*(len(parts)-1) or './'
        collection_links = ''.join('<a href="'+prefix+'colecao/'+taxonomy_slug(n)+'/">'+escape(n)+'</a>' for n in collection_names)
        footer = footer_template.replace('@@ROOT@@',prefix).replace('@@COLLECTION_LINKS@@',collection_links)
        assert '@@' not in footer
        html, n = re.subn(r'<footer\b[^>]*>[\s\S]*?</footer>', lambda m: footer, html, count=1, flags=re.I)
        if not n:
            html = html.replace('</body>',footer+'</body>',1)
        html = html.replace('</head>','<link rel="stylesheet" href="'+prefix+'assets/rodape.css"></head>',1)
        assert html.count('class="geb-footer"') == 1
    assert set(re.findall(r'mailto:([^"?\s]+)',html)) <= {'contato@grupoeduardabispo.com.br'}, (page,'contato não autorizado')
    page.write_text(html)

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
    if path.parent.parent.name == 'livro' and path.parent.name != 'modelo':
        assert not re.search(r'proposta editorial|eixo proposto|a confirmar|em conferência|catálogo legado|preço proposto|edição a conferir|arquivo a localizar|direitos de distribuição aguardam', path.read_text(), flags=re.I), (path, 'jargão interno na copy pública')
    for link in parser.links:
        u = urlsplit(link)
        if u.scheme or u.netloc or not u.path: continue
        assert not u.path.startswith('/'), (path, link, 'link absoluto')
        target = (path.parent/unquote(u.path)).resolve()
        assert target.is_relative_to(out.resolve()), (path, link, 'fora da prévia')
        if target.is_dir(): target /= 'index.html'
        assert target.exists(), (path, link, 'destino ausente')
print(f'OK: {len(data)} LPs, {len(data)} capas e {len(paths)} arquivos de frontend; nenhum download ativo.')
