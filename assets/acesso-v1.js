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
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "lei-da-atracao-em-perspectiva-002": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 19,90",
    "currency": "BRL"
  },
  "encontrar-uma-parceria-compativel-003": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "estilos-de-aprendizagem-e-personalidade-004": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "conhecer-alguem-para-compartilhar-a-vida-005": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "intimidade-e-romance-006": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "reavivar-o-romance-007": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "namoro-online-com-consciencia-008": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "relacionamentos-amorosos-009": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "encontros-rapidos-e-novas-conexoes-010": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "financas-da-familia-em-ordem": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "preparando-se-para-o-relacionamento-certo-012": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "relacionamentos-e-compatibilidade-013": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "o-discurso-de-casamento-014": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "ideias-para-um-dia-dos-namorados-memoravel-015": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "reflexoes-sobre-crises-conjugais-016": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "fazendo-e-mantendo-amigos-017": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "cuidado-com-o-relacionamento-018": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "casamento-dentro-do-orcamento": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "economia-no-dia-a-dia-da-familia-020": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "crises-no-casamento-021": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "conexoes-com-autenticidade-022": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "confianca-em-si-023": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "economia-no-casamento-024": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "fe-e-casamento-025": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "ferias-com-a-familia-026": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "repensando-o-casamento-em-crise-027": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "como-convidar-alguem-para-sair-028": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "depois-do-termino-029": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "comecando-a-namorar-030": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "repensando-o-casamento-em-crise-edicao-a-conferir-031": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "guarda-de-filhos-pontos-de-atencao-032": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "amor-incondicional-033": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "desejos-e-escolhas-034": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 19,90",
    "currency": "BRL"
  },
  "a-arte-de-fazer-um-convite-035": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "conexao-e-atracao-036": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "amor-e-relacionamentos-037": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "encontros-online-em-cinco-etapas-038": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "apos-o-fim-de-uma-relacao-039": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "voce-consegue-040": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 19,90",
    "currency": "BRL"
  },
  "metas-em-acao": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 9,90",
    "currency": "BRL"
  },
  "o-poder-do-pensamento-positivo-042": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "abundancia-em-perspectiva-043": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "melhorando-o-estilo-de-vida-044": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "saude-mental-e-cotidiano-045": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "linguagem-corporal-046": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "mente-e-memoria-047": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "reflexoes-sobre-felicidade-048": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "conectando-etapas-049": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "a-felicidade-comeca-com-voce-050": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "persistencia-no-caminho-para-o-sucesso-051": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "cinco-etapas-para-refletir-sobre-proposito-052": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "compreendendo-as-emocoes-053": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "lidando-com-a-raiva-054": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "tecnicas-de-atencao-e-reflexao-055": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "ideias-de-promocao-e-comunicacao-056": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "reflexoes-sobre-amor-057": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "como-falar-em-palco-058": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "persuasao-com-responsabilidade-059": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "riqueza-e-lei-da-atracao-em-perspectiva-060": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "lidando-com-a-timidez-061": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "entendendo-a-linguagem-corporal-062": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "escrevendo-seu-proprio-livro-063": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "voce-nasceu-para-vencer-064": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "mentalidade-de-sucesso-065": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "sete-reflexoes-para-uma-vida-feliz-066": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "saude-mental-reflexoes-e-cuidado-067": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "pensamento-e-habitos-068": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "ilusionismo-e-leitura-mental-069": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "estrategias-de-lideranca-070": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "mentalidade-financeira-em-perspectiva-071": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "mentalidade-para-o-sucesso-072": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "projeto-pessoal-073": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "gratidao-e-perspectiva-074": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "falar-em-publico-para-iniciantes-075": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "a-magia-da-linguagem-corporal-076": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "seo-para-sites-de-sucesso-077": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 0,00",
    "currency": "BRL"
  },
  "taticas-de-marketing-digital-078": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "tempo-e-dinheiro-nos-negocios-em-casa-079": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "criando-uma-marca-online-080": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "organizando-as-dividas-081": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "planejando-viagens-com-mais-organizacao-082": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "decoracao-de-festas-como-negocio-083": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "renda-extra-com-artesanato-084": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "erros-comuns-no-planejamento-de-viagens-085": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "educacao-e-convivencia-com-caes-086": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "infoprodutos-ideias-e-primeiros-passos-087": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "marketing-criativo-para-pequenos-negocios-098": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "taticas-de-seo-e-experiencia-do-visitante-099": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "sucesso-no-marketing-por-e-mail-100": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "pagina-de-vendas-eficaz-101": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "seu-primeiro-site-de-membros-102": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "trafego-para-sites-e-negocios-digitais-103": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "seo-para-blogs-estudo-de-caso-104": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "marketing-nas-redes-sociais-105": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "squeeze-page-secrets-106": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "show-de-conversoes-107": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 0,00",
    "currency": "BRL"
  },
  "dicas-valiosas-para-promover-seu-site-108": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 0,00",
    "currency": "BRL"
  },
  "sua-empresa-na-internet-109": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 0,00",
    "currency": "BRL"
  },
  "os-segredos-da-criacao-de-videos-110": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 0,00",
    "currency": "BRL"
  },
  "guia-pratico-marketing-internet-pequenas-empresas-111": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 0,00",
    "currency": "BRL"
  },
  "web-vencedor-vendas-pela-internet-112": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "mentoria-e-lideranca-de-equipes-113": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "vendas-online-e-gestao-de-pedidos-114": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 19,90",
    "currency": "BRL"
  },
  "networking-profissional-115": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "offline-super-cash-service-business-fundamentals-116": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "status-de-super-afiliado-117": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "squidoo-basics-118": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 2.99",
    "currency": "USD"
  },
  "sobreviver-a-recessao-119": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "sobrevivencia-no-marketing-de-rede-120": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "seja-o-dono-divulgacao-e-revenda-digital-121": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 9,90",
    "currency": "BRL"
  },
  "amazon-associates-affiliate-marketing-fundamentals-122": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "amazon-associados-fundamentos-do-marketing-de-afiliados-123": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "forum-marketing-secrets-124": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "high-ticket-marketing-secrets-125": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "warrior-special-offers-secrets-126": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "ofertas-especiais-e-marketing-em-foruns-127": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "free-reports-exposed-128": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 2.99",
    "currency": "USD"
  },
  "programacao-php-fundamentos-e-aplicacoes-129": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 24,90",
    "currency": "BRL"
  },
  "personality-quadrants-dating-guide-130": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "programas-de-afiliados-fundamentos-131": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "key-principles-for-all-entrepreneurs-132": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "not-a-writer-not-a-problem-133": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "desafios-do-sucesso-nos-negocios-online-134": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 9,90",
    "currency": "BRL"
  },
  "why-some-people-fail-at-internet-marketing-135": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "por-que-algumas-pessoas-falham-no-marketing-na-internet-136": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "why-do-most-clickbank-marketers-fail-137": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 2.99",
    "currency": "USD"
  },
  "ask-that-girl-dating-and-conversation-138": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "the-real-law-of-attraction-code-139": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 4.99",
    "currency": "USD"
  },
  "plano-de-negocios-para-empresas-na-internet-140": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 0,00",
    "currency": "BRL"
  },
  "think-and-grow-rich-for-internet-entrepreneurs-141": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "to-kindle-or-not-to-kindle-142": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "para-kindle-ou-nao-kindle-143": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "os-segredos-dos-rendimentos-recorrentes-144": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "forum-marketing-overdrive-145": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "os-segredos-de-escrever-artigos-146": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "the-cpa-illuminati-cost-per-action-marketing-147": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "marketing-cpa-fundamentos-e-redes-148": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "os-nove-tipos-de-personalidade-149": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "tres-etapas-do-processo-de-vendas-150": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 0,00",
    "currency": "BRL"
  },
  "one-two-punch-customer-testimonials-151": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "top-10-mistakes-to-avoid-in-internet-marketing-152": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "dez-erros-a-evitar-no-marketing-digital-153": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "marketing-viral-conteudo-e-alcance-154": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "o-poder-dos-grupos-155": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "the-48-hour-plan-156": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "fundamentos-para-divulgar-seu-site-157": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 9,90",
    "currency": "BRL"
  },
  "guia-de-geracao-de-contatos-158": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "the-forex-mastermind-trading-concepts-159": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "forex-conceitos-e-riscos-da-negociacao-160": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "guia-do-trabalho-a-partir-de-casa-161": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 19,90",
    "currency": "BRL"
  },
  "guia-do-empreendedor-digital-162": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "internet-business-for-newbies-163": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "affiliate-cash-machines-164": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "nocoes-basicas-de-seo-165": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "the-road-to-niches-166": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "marketing-relacional-com-emails-167": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "online-marketing-for-offline-businesses-168": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "guide-to-successful-information-marketing-169": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "guide-to-self-publishing-success-170": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "landing-page-success-guide-171": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "manual-do-copywriter-173": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "introduction-to-cpa-174": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "business-gamification-175": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "internet-marketing-basics-for-newbies-176": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "confident-public-speaking-unlocked-177": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "estrategias-de-vendas-intemporais-178": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "crowdfunded-179": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "contratacao-de-trabalhadores-virtuais-180": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "how-to-use-words-that-sell-181": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "entendendo-e-dominando-o-blog-wordpress-182": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "como-trabalhar-menos-e-alcancar-mais-183": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "como-falar-em-palco-e-cativar-o-seu-publico-184": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "building-influence-with-free-membership-sites-186": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "how-to-develop-your-own-hot-selling-product-187": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "10-maneiras-de-escrever-anuncios-mais-eficazes-189": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "7-passos-para-ter-seu-proprio-produto-digital-190": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "marketing-online-191": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "easy-ezine-profits-192": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "fiverr-gold-193": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "como-atrair-mais-clientes-online-194": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "5-dicas-para-divulgar-online-195": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "21-dicas-para-recrutar-afiliados-196": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "como-estar-motivado-e-alcancar-o-sucesso-197": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "como-levar-o-seu-blog-para-o-proximo-nivel-198": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "como-gerar-trafego-para-o-seu-blog-199": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "marketing-de-afiliados-de-a-a-z-200": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "marketing-viral-201": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "marketing-por-e-mail-de-a-a-z-202": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "create-a-successful-marketing-plan-from-scratch-204": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "4-ways-to-choose-the-best-graphic-designer-for-your-business-205": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 1.49",
    "currency": "USD"
  },
  "redes-sociais-facilitadas-206": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "economizando-tempo-e-dinheiro-em-negocios-a-partir-de-casa-207": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "especialista-em-redacao-copywriting-208": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "descubra-as-coisas-obrigatorias-na-criacao-de-uma-marca-de-sucesso-211": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "build-your-tribe-212": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "marketing-com-newsletters-de-a-a-z-213": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "a-mentalidade-de-sucesso-do-empreendedor-online-214": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "a-febre-das-palavras-chave-215": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 9,90",
    "currency": "BRL"
  },
  "12-segredos-sobre-seo-para-ter-um-site-de-sucesso-216": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 4,90",
    "currency": "BRL"
  },
  "elementos-para-uma-pagina-de-vendas-efetiva-217": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 9,90",
    "currency": "BRL"
  },
  "e-book-marketing-exposed-218": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 2.49",
    "currency": "USD"
  },
  "como-comecar-um-blog-de-sucesso-219": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 9,90",
    "currency": "BRL"
  },
  "as-melhores-estrategias-de-marketing-220": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "emergency-cash-with-freelancing-221": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 1.49",
    "currency": "USD"
  },
  "google-adsense-for-newbies-223": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "como-ganhar-dinheiro-com-um-blog-227": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 9,90",
    "currency": "BRL"
  },
  "como-se-tornar-um-lider-em-marketing-online-229": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 9,90",
    "currency": "BRL"
  },
  "capacitacao-financeira-230": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 9,90",
    "currency": "BRL"
  },
  "como-iniciar-um-lucrativo-negocio-online-231": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 9,90",
    "currency": "BRL"
  },
  "como-gerar-toneladas-de-trafego-com-banners-233": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 4,90",
    "currency": "BRL"
  },
  "6-ideias-para-comecar-a-ganhar-dinheiro-na-internet-234": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 9,90",
    "currency": "BRL"
  },
  "explosao-nas-redes-sociais-238": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "the-rules-to-forum-marketing-239": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 1.49",
    "currency": "USD"
  },
  "branding-yourself-and-your-business-240": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "the-complete-internet-marketing-strategy-241": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "5-top-tools-for-starting-a-membership-242": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 1.49",
    "currency": "USD"
  },
  "guide-to-give-away-events-250": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 2.49",
    "currency": "USD"
  },
  "como-comprar-da-china-253": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 9,90",
    "currency": "BRL"
  },
  "desenvolva-o-seu-qi-financeiro-257": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 9,90",
    "currency": "BRL"
  },
  "firesale-essence-261": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 2.49",
    "currency": "USD"
  },
  "e-books-gratis-expostos-262": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 9,90",
    "currency": "BRL"
  },
  "ganhar-dinheiro-com-hospedagem-de-sites-265": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 9,90",
    "currency": "BRL"
  },
  "como-criar-mini-sites-arrasadores-que-vendem-como-loucos-266": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "fire-your-boss-and-join-the-internet-marketing-revolution-268": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 2.49",
    "currency": "USD"
  },
  "estrategias-de-dinheiro-278": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 9,90",
    "currency": "BRL"
  },
  "como-planejar-seu-primeiro-produto-digital-282": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 9,90",
    "currency": "BRL"
  },
  "vida-no-marketing-digital-283": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "marketing-na-internet-para-maes-que-ficam-em-casa-284": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "inteligencia-artificial-em-marketing-digital-285": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "webinars-de-a-a-z-286": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "trafego-segmentado-simplificado-288": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "o-grande-curso-de-leitura-rapida-289": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "marketing-with-infographics-290": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "my-google-classroom-291": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "a-explosao-do-marketing-de-rede-292": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "copywriting-supremo-293": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "e-mail-marketing-super-eficiente-294": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "marketing-de-nicho-295": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "copy-persuasiva-para-instagram-296": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "timeless-sales-strategies-297": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "US$ 3.99",
    "currency": "USD"
  },
  "como-criar-o-seu-negocio-online-gerando-novas-fontes-de-renda-209": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "abc-do-e-commerce-210": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "divulgacao-de-blogs-nos-mecanismos-de-busca-226": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "escrita-magica-248": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "guia-passo-a-passo-para-ganhar-dinheiro-com-o-hotmart-252": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "5-dicas-para-comecar-a-ganhar-dinheiro-na-internet-255": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "17-maneiras-de-ganhar-dinheiro-na-internet-256": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "e-mails-milionarios-263": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "lucrando-sem-gastar-274": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "12-passos-para-divulgar-seu-site-ou-blog-275": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "como-ganhar-dinheiro-com-wordpress-277": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "dicas-de-saude-comprovada-088": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "super-alimentos-antienvelhecimento-089": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "adeus-a-depressao-090": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "sopa-para-emagrecer-091": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "como-perder-peso-comendo-092": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "como-queimar-gordura-com-danca-094": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "tenha-uma-barriga-chapada-facilmente-095": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "alimentos-caseiros-para-animais-096": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "online-business-plan-097": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "",
    "currency": "BRL",
    "catalogOnly": true
  },
  "um-guia-para-gestao-da-reputacao-online-172": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "unlocking-the-niche-code-185": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "",
    "currency": "BRL",
    "catalogOnly": true
  },
  "30-truques-para-maximizar-as-taxas-de-conversao-188": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "referral-marketing-special-report-203": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "google-exposto-222": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "google-adsense-para-blog-monetizacao-224": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "aprenda-como-montar-e-ganhar-dinheiro-com-seu-blog-wordpress-v1-0-225": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "30-maximum-conversion-rate-tips-228": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "como-receber-dinheiro-online-232": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "dezenove-regras-operacionais-para-se-tornar-um-vencedor-235": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "pequeno-mestria-negocios-236": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "7-key-elements-every-successful-marketer-follows-237": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "show-me-the-plan-part-1-243": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "show-me-the-plan-part-2-244": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "infonegocio-como-ganhar-dinheiro-vendendo-produtos-digitais-pela-internet-245": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "",
    "currency": "BRL",
    "catalogOnly": true
  },
  "manual-mini-site-no-blogger-246": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "maquina-de-trafego-247": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "mr-x-reveals-all-249": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "google-secrets-251": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "a-fabrica-dos-sonhos-254": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "7-caminhos-para-um-trafego-ilimitado-258": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "bum-marketing-259": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "the-jvzoo-success-story-260": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "como-ter-lucros-com-a-publicidade-no-facebook-264": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "despeca-o-seu-patrao-267": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "como-ganhar-dinheiro-online-269": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "como-ganhar-dinheiro-na-internet-sem-gastar-270": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "desperate-market-domination-271": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "link-wheel-mastery-272": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "as-3-melhores-maneiras-de-ganhar-dinheiro-na-internet-273": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "marketing-de-rede-dicas-para-o-sucesso-276": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "as-armadilhas-mortais-do-marketing-de-rede-279": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "a-sobrevivencia-no-marketing-de-rede-280": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "",
    "currency": "BRL",
    "catalogOnly": true
  },
  "1-fato-revolucionario-que-pode-mudar-sua-vida-hoje-281": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "resale-rights-the-alternative-298": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "",
    "currency": "BRL",
    "catalogOnly": true
  },
  "como-ganhar-com-mini-sites-299": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "o-famoso-direito-de-revenda-300": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "planos-secretos-lucros-de-10-reais-301": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "a-comprehensive-guide-to-finding-your-perfect-woman-302": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "various-personality-types-and-how-to-deal-with-them-303": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "super-speed-dating-secrets-304": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "sex-and-romance-305": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "rekindle-the-romance-306": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "online-dating-secrets-307": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "love-and-relationships-308": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "getting-ready-for-the-right-relationship-309": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "getting-the-women-of-your-dreams-310": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "the-perfect-wedding-speech-311": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "romantic-ideas-for-a-memorable-valentine-s-day-312": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "divorce-prevention-rescue-mission-313": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "how-to-save-your-relationship-314": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "how-to-organize-your-wedding-on-a-budget-315": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "money-saving-tips-for-families-316": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "prevent-divorce-and-save-your-marriage-317": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "how-to-become-the-girl-that-men-adore-318": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "concrete-confidence-319": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "how-to-woo-a-woman-320": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "how-to-get-your-ex-back-321": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "how-to-date-any-girl-322": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "how-to-win-at-child-custody-battle-323": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "attraction-getting-what-you-want-324": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "the-art-of-asking-a-girl-out-325": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "the-fine-art-of-seduction-326": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "5-steps-to-online-dating-success-327": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "7-simple-ways-to-get-your-ex-back-328": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "the-abundance-manifesto-329": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "empowered-happiness-bible-330": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "5-secrets-to-staying-persistent-in-your-path-to-success-331": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "5-steps-to-finding-your-purpose-in-life-332": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "empowered-love-bible-333": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "attracting-wealth-through-the-law-of-attraction-334": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "mind-health-secrets-335": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "mind-hacking-secrets-336": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "side-hustle-337": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "greatness-through-gratitude-338": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "pequenos-almocos-saudaveis-para-uma-semana-339": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "lanches-saudaveis-para-uma-semana-340": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "jantares-saudaveis-para-uma-semana-341": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "sobremesas-saudaveis-para-uma-semana-342": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "exercicios-semanais-343": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "calorias-entram-calorias-saem-344": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "como-impulsionar-o-seu-metabolismo-345": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  },
  "adaptacao-de-materiais-digitais-287": {
    "mode": "coming_soon",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90",
    "currency": "BRL"
  }
};
const slug = document.body.dataset.product;
const offer = offers[slug];
if (!offer) return;
const lang = document.documentElement.lang.split('-')[0];
const free = offer.price === 'R$ 0,00' || offer.price === 'US$ 0.00' || offer.price === '€ 0,00';
const caption = lang === 'en' ? (free ? 'ACCESS FOR FREE' : 'BUY') : lang === 'es' ? (free ? 'ACCEDER GRATIS' : 'COMPRAR') : (free ? 'ACESSAR GRATUITAMENTE' : 'COMPRAR');
let url;
try { const candidate = new URL(offer.url); if (candidate.protocol === 'https:') url = candidate.href; } catch (_) {}
document.querySelectorAll('[data-access]').forEach(node => {
  node.textContent = offer.catalogOnly ? (lang === 'en' ? 'UNAVAILABLE' : 'INDISPONÍVEL') : caption;
  if (offer.enabled === true && url && ['paid','free'].includes(offer.mode)) {
    const link = document.createElement('a');
    link.className = node.className; link.href = url; link.textContent = caption;
    link.rel = 'noopener noreferrer'; link.dataset.access = ''; node.replaceWith(link);
  } else { node.disabled = true; }
});
})();
