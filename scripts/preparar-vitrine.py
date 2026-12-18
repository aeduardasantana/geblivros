from pathlib import Path
from html import escape, unescape
import json
import re

out = Path("production-build")
catalog_path = out / "assets/catalogo-v1.js"
raw = catalog_path.read_text()
catalog = json.loads(raw.strip().removeprefix("window.GEB_CATALOGO=").removesuffix(";"))
access_path = out / "assets/acesso-v1.js"
access_raw = access_path.read_text()
match = re.search(r"const offers = (\{[\s\S]*?\n\});", access_raw)
offers = json.loads(match.group(1))

# Valores comerciais propostos em BRL. Não representam conversão cambial.
blocked = {"GBL-CAND-097", "GBL-CAND-297", "GBL-CAND-298"}
for p in catalog:
    slug = p["slug"]
    if p.get("variantOf") or p["id"] in blocked:
        old_price = p.get("price", "")
        old_currency = p.get("currency", "BRL")
        p["currency"] = "BRL"
        p["price"] = ""
        p["catalogOnly"] = True
        offers[slug].update(price="", currency="BRL", catalogOnly=True,
                            enabled=False, url="", mode="coming_soon")
        if old_price:
            path = out / "livro" / slug / "index.html"
            page = path.read_text()
            old_label = ("US$ " + old_price.replace(",", ".") if old_currency == "USD"
                         else "€ " + old_price if old_currency == "EUR" else "R$ " + old_price)
            page = page.replace(old_label, "—")
            path.write_text(page)
        continue
    old_price = p.get("price", "")
    if p.get("sample") is True:
        p["price"] = "0,00"
    elif p.get("currency") != "BRL" or not old_price or old_price == "0,00":
        p["price"] = "14,90"
    p["currency"] = "BRL"
    p.pop("catalogOnly", None)
    offer = offers[slug]
    offer.update(price="R$ " + p["price"], currency="BRL", mode="coming_soon",
                 enabled=False, url="")
    offer.pop("catalogOnly", None)
    path = out / "livro" / slug / "index.html"
    page = path.read_text()
    lang = re.search(r'<html\s+lang="([^"]+)"', page).group(1).split("-")[0]
    words = {
        "pt": ("Preço", "Comprar", "Sobre o livro", "Para quem é", "Como funciona a compra", "A compra será habilitada nesta página quando o pagamento estiver configurado.", "Conheça a leitura", "Formato", "Idioma", "E-book"),
        "en": ("Price", "Buy", "About the book", "Who it is for", "How to buy", "Purchasing will be enabled on this page when payment is configured.", "Explore the book", "Format", "Language", "E-book"),
        "es": ("Precio", "Comprar", "Sobre el libro", "Para quién es", "Cómo comprar", "La compra estará disponible en esta página cuando se configure el pago.", "Conoce el libro", "Formato", "Idioma", "Libro digital")
    }.get(lang)
    if not words:
        raise ValueError("Idioma sem tradução de interface: " + lang)
    price_label, buy, about, audience, how, notice, explore, fmt, language, ebook = words
    # Aproveita as descrições já existentes na edição da página.
    paragraphs = []
    for block in re.findall(r'<div class="copy">([\s\S]*?)</div>', page):
        for para in re.findall(r'<p[^>]*>([\s\S]*?)</p>', block):
            text = unescape(re.sub(r'<[^>]+>', '', para)).strip()
            if text and text not in paragraphs and not re.search(
                r'esta ficha|sem oferta|compra e o download|referência editorial|disponível em breve|reference work:', text, re.I):
                paragraphs.append(text)
    title, hook = escape(p["title"]), escape(p.get("hook", ""))
    category = escape(p["category"]) if lang == "pt" else "GEB Livros"
    detail = "".join("<p>" + escape(t) + "</p>" for t in paragraphs[:3])
    if not detail:
        detail = "<p>" + hook + "</p>"
    lang_name = {"pt":"Português", "en":"English", "es":"Español"}[lang]
    price = "R$ " + p["price"]
    main = f'''<main><section class="hero"><div class="wrap hero-grid">
<div class="cover cover-art"><img src="../../assets/capas/{slug}.svg" width="480" height="720" alt="{title}"></div>
<div><p class="eyebrow">{category} · GEB Livros</p><h1>{title}</h1>
<p class="lead"><strong>{hook}</strong></p><div class="buyline"><span class="price"><span>{price_label}</span><br><b data-price>{price}</b></span>
<button class="button" type="button" data-access disabled>{buy}</button></div>
<p class="micro">{notice}</p><div class="badges"><span>GEB LIVROS</span></div></div></div></section>
<section class="wrap layer"><div class="layer-head"><p class="layer-num">01</p><div><h2>{about}</h2><div class="copy">{detail}</div></div></div></section>
<section class="wrap layer"><div class="layer-head"><p class="layer-num">02</p><div><h2>{audience}</h2><div class="copy"><p>{category} · {lang_name}</p></div></div></div></section>
<section class="offer" id="oferta"><div class="wrap"><div class="offer-head"><h2>{explore}</h2></div>
<div class="offer-card"><div class="offer-card-top"><h3>{title}</h3><div class="offer-price"><span>{price_label}</span><br><b data-price>{price}</b></div></div>
<div class="offer-list"><div>{language} · {lang_name}</div></div><button class="button" type="button" data-access disabled>{buy}</button><p>{notice}</p></div></div></section>
<section class="wrap faq"><h2>{how}</h2><p>{notice}</p></section></main>'''
    page, n = re.subn(r'<main\b[^>]*>[\s\S]*?</main>', lambda _: main, page, count=1)
    assert n == 1, slug
    page = re.sub(r'<html\s+lang="[^"]+"', '<html lang="' + {"pt":"pt-BR","en":"en","es":"es"}[lang] + '"', page, count=1)
    path.write_text(page)

catalog_path.write_text("window.GEB_CATALOGO=" + json.dumps(catalog, ensure_ascii=False, separators=(",", ":")) + ";\n")
access_path.write_text(access_raw[:match.start(1)] + json.dumps(offers, ensure_ascii=False, indent=2) + access_raw[match.end(1):])
# Atualiza preços na listagem estática e nas páginas de navegação.
for path in out.rglob("*.html"):
    html = path.read_text()
    html = re.sub(r'US\$\s*\d+[.,]\d{2}|€\s*\d+[.,]\d{2}', 'R$ 14,90', html)
    if path.parent.parent.name != "livro":
        by_slug = {p["slug"]: p for p in catalog}
        def update_row(m):
            row = m.group(0)
            slug = re.search(r'livro/([a-z0-9-]+)/', row)
            if not slug or slug.group(1) not in by_slug:
                return row
            p = by_slug[slug.group(1)]
            label = "Sem oferta" if p.get("catalogOnly") else "R$ " + p["price"]
            row = re.sub(r'(<td class="money">)[^<]*(</td>)',
                         lambda t: t.group(1) + label + t.group(2), row)
            row = re.sub(r'data-currency="[^"]*"', 'data-currency="BRL"', row)
            row = re.sub(r'data-price="[^"]*"', 'data-price="' +
                         (p["price"].replace(",", ".") or "0") + '"', row)
            return row
        html = re.sub(r'<tr\b[^>]*>[\s\S]*?</tr>', update_row, html)
    path.write_text(html)
assert all(not o.get("enabled") and not o.get("url") for o in offers.values())
print("Vitrine preparada em BRL; pagamentos permanecem desativados.")
