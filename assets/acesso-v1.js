/* Central de acesso: altere somente os registros abaixo para ativar download ou checkout.
 * URL deve apontar a uma cópia autorizada, nunca a uma pasta ou original editável.
 * Antes de cobrar, retire o acesso público da cópia gratuita, se aplicável.
 */
(() => {
'use strict';
const offers = {
  "financas-da-familia-em-ordem": {
    "mode": "free",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "casamento-dentro-do-orcamento": {
    "mode": "free",
    "enabled": false,
    "url": "",
    "price": "R$ 14,90"
  },
  "metas-em-acao": {
    "mode": "free",
    "enabled": false,
    "url": "",
    "price": "R$ 9,90"
  }
};
const slug = document.body.dataset.product;
const offer = offers[slug];
if (!offer) return;
const free = offer.mode === 'free';
const caption = free ? 'GRATUITO HOJE' : 'ACESSAR AGORA';
let url = null;
try { const candidate = new URL(offer.url); if (candidate.protocol === 'https:') url = candidate.href; } catch (_) {}
const active = offer.enabled === true && url !== null && ['free','paid'].includes(offer.mode);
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
document.querySelectorAll('[data-access-price]').forEach(el => {el.textContent = free ? 'R$ 0,00' : offer.price;});
document.querySelectorAll('[data-access-label]').forEach(el => {el.textContent = free ? 'Acesso nesta etapa' : 'Valor do acesso';});
document.querySelectorAll('[data-access-message]').forEach(el => {el.textContent = active ? (free ? 'Acesso gratuito, sem cobrança.' : 'Você será direcionado ao checkout.') : 'Oferta em preparação. O link de acesso ainda não foi liberado.';});
document.querySelectorAll('[data-access-faq]').forEach(el => {el.textContent = active ? (free ? 'Clique em GRATUITO HOJE para acessar o material, sem pagamento.' : 'Clique em ACESSAR AGORA para seguir ao checkout.') : 'O acesso será liberado assim que o arquivo e as condições de distribuição forem validados.';});
document.querySelectorAll('[data-access-banner]').forEach(el => {el.textContent = active ? (free ? 'Acesso gratuito nesta etapa' : 'Oferta disponível') : 'PRÉVIA EDITORIAL · Acesso em preparação';});
})();