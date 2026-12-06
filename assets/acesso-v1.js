/* Central de acesso: altere somente os registros abaixo para ativar download ou checkout.
 * URL deve apontar a uma cópia autorizada, nunca a uma pasta ou original editável.
 * Antes de cobrar, retire o acesso público da cópia gratuita, se aplicável.
 */
(() => {
'use strict';
document.querySelectorAll('.mark img').forEach(img=>{const fallback=()=>img.closest('.mark').classList.add('logo-failed');img.addEventListener('error',fallback);if(img.complete&&!img.naturalWidth)fallback();});
const offers = {
  "conversas-que-aproximam-001": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "lei-da-atracao-em-perspectiva-002": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 19,90"
  },
  "encontrar-uma-parceria-compativel-003": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "estilos-de-aprendizagem-e-personalidade-004": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "conhecer-alguem-para-compartilhar-a-vida-005": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "intimidade-e-romance-006": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "reavivar-o-romance-007": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "namoro-online-com-consciencia-008": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "relacionamentos-amorosos-009": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "encontros-rapidos-e-novas-conexoes-010": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "financas-da-familia-em-ordem": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "preparando-se-para-o-relacionamento-certo-012": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "relacionamentos-e-compatibilidade-013": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "o-discurso-de-casamento-014": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "ideias-para-um-dia-dos-namorados-memoravel-015": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "reflexoes-sobre-crises-conjugais-016": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "fazendo-e-mantendo-amigos-017": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "cuidado-com-o-relacionamento-018": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "casamento-dentro-do-orcamento": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "economia-no-dia-a-dia-da-familia-020": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "crises-no-casamento-021": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "conexoes-com-autenticidade-022": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "confianca-em-si-023": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "economia-no-casamento-024": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "fe-e-casamento-025": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "ferias-com-a-familia-026": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "repensando-o-casamento-em-crise-027": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "como-convidar-alguem-para-sair-028": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "depois-do-termino-029": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "comecando-a-namorar-030": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "repensando-o-casamento-em-crise-edicao-a-conferir-031": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "guarda-de-filhos-pontos-de-atencao-032": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "amor-incondicional-033": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "desejos-e-escolhas-034": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 19,90"
  },
  "a-arte-de-fazer-um-convite-035": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "conexao-e-atracao-036": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "amor-e-relacionamentos-037": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "encontros-online-em-cinco-etapas-038": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "apos-o-fim-de-uma-relacao-039": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "voce-consegue-040": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 19,90"
  },
  "metas-em-acao": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 9,90"
  },
  "o-poder-do-pensamento-positivo-042": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "abundancia-em-perspectiva-043": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "melhorando-o-estilo-de-vida-044": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "saude-mental-e-cotidiano-045": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "linguagem-corporal-046": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "mente-e-memoria-047": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "reflexoes-sobre-felicidade-048": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "conectando-etapas-049": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "a-felicidade-comeca-com-voce-050": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "persistencia-no-caminho-para-o-sucesso-051": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "cinco-etapas-para-refletir-sobre-proposito-052": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "compreendendo-as-emocoes-053": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "lidando-com-a-raiva-054": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "tecnicas-de-atencao-e-reflexao-055": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "ideias-de-promocao-e-comunicacao-056": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "reflexoes-sobre-amor-057": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "como-falar-em-palco-058": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "persuasao-com-responsabilidade-059": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "riqueza-e-lei-da-atracao-em-perspectiva-060": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "lidando-com-a-timidez-061": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "entendendo-a-linguagem-corporal-062": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "escrevendo-seu-proprio-livro-063": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "voce-nasceu-para-vencer-064": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "mentalidade-de-sucesso-065": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "sete-reflexoes-para-uma-vida-feliz-066": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "saude-mental-reflexoes-e-cuidado-067": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "pensamento-e-habitos-068": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "ilusionismo-e-leitura-mental-069": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "estrategias-de-lideranca-070": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "mentalidade-financeira-em-perspectiva-071": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "mentalidade-para-o-sucesso-072": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "projeto-pessoal-073": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "gratidao-e-perspectiva-074": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "falar-em-publico-para-iniciantes-075": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "a-magia-da-linguagem-corporal-076": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "o-poder-de-criar-seu-futuro": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 27,90"
  },
  "por-que-sonhar": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 26,90"
  },
  "a-obra-do-lider": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 17,90"
  },
  "adoracao-sem-palavras": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 18,90"
  },
  "o-poder-do-empoderamento": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 19,90"
  },
  "a-alegria-de-sonhar": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 25,90"
  },
  "seo-para-sites-de-sucesso-077": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 0,00"
  },
  "taticas-de-marketing-digital-078": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "tempo-e-dinheiro-nos-negocios-em-casa-079": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "criando-uma-marca-online-080": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "organizando-as-dividas-081": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "planejando-viagens-com-mais-organizacao-082": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "decoracao-de-festas-como-negocio-083": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "renda-extra-com-artesanato-084": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "erros-comuns-no-planejamento-de-viagens-085": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "educacao-e-convivencia-com-caes-086": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "infoprodutos-ideias-e-primeiros-passos-087": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "marketing-criativo-para-pequenos-negocios-098": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "taticas-de-seo-e-experiencia-do-visitante-099": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "sucesso-no-marketing-por-e-mail-100": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "pagina-de-vendas-eficaz-101": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "seu-primeiro-site-de-membros-102": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "trafego-para-sites-e-negocios-digitais-103": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "seo-para-blogs-estudo-de-caso-104": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "marketing-nas-redes-sociais-105": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "squeeze-page-secrets-106": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "show-de-conversoes-107": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 0,00"
  },
  "dicas-valiosas-para-promover-seu-site-108": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 0,00"
  },
  "sua-empresa-na-internet-109": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 0,00"
  },
  "os-segredos-da-criacao-de-videos-110": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 0,00"
  },
  "guia-pratico-marketing-internet-pequenas-empresas-111": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 0,00"
  }
};
const slug = document.body.dataset.product;
const offer = offers[slug];
if (!offer) return;
const free = offer.mode === 'free';
const en = document.documentElement.lang === 'en';
let url = null;
try { const candidate = new URL(offer.url); if (candidate.protocol === 'https:') url = candidate.href; } catch (_) {}
const active = offer.enabled === true && url !== null && ['free','paid'].includes(offer.mode);
const caption = en ? (!active ? 'COMING SOON' : free ? 'FREE ACCESS' : 'ACCESS NOW') : (!active ? 'DISPONÍVEL EM BREVE' : free ? 'GRATUITO HOJE' : 'ACESSAR AGORA');
document.querySelectorAll('[data-access]').forEach(node => {
  node.textContent = caption;
  if (active) {
    const a = document.createElement('a');
    a.className = node.className;
    a.href = url;
    a.textContent = caption;
    a.rel = 'noopener noreferrer';
    a.dataset.access = '';
    node.replaceWith(a);
  } else { node.disabled = true; }
});
document.querySelectorAll('[data-access-price]').forEach(el => {el.textContent = offer.price === 'R$ 0,00' ? (en ? 'Free' : 'Gratuito') : offer.price;});
document.querySelectorAll('[data-access-label]').forEach(el => {el.textContent = en ? 'Price' : 'Preço do material';});
document.querySelectorAll('[data-access-message]').forEach(el => {el.textContent = en ? (active ? (free ? 'Free access.' : 'Continue to checkout.') : 'This title is coming soon. No payment is being collected.') : active ? (free ? 'Acesso gratuito, sem cobrança.' : 'Você será direcionado ao checkout.') : 'Este material estará disponível em breve. Não há cobrança neste momento.';});
document.querySelectorAll('[data-access-faq]').forEach(el => {el.textContent = en ? (active ? (free ? 'Select FREE ACCESS to open the book.' : 'Select ACCESS NOW to continue.') : 'Access is not yet available. Check this page for availability.') : active ? (free ? 'Clique em GRATUITO HOJE para acessar o material, sem pagamento.' : 'Clique em ACESSAR AGORA para seguir ao checkout.') : 'O acesso ainda não está disponível. Consulte esta página para acompanhar a disponibilidade.';});
document.querySelectorAll('[data-access-banner]').forEach(el => {el.textContent = en ? (active ? (free ? 'Free access' : 'Available') : 'COMING SOON') : active ? (free ? 'Acesso gratuito nesta etapa' : 'Oferta disponível') : 'DISPONÍVEL EM BREVE';});
})();