# Checkout do piloto GEB Livros

Serviço Node.js 24 com SQLite para integrar a InfinitePay. A implantação está desativada por padrão. O frontend estático continua exibindo os detalhes e o preço de R$ 9,90 do produto 282, com o botão no estado atual. Este serviço não é publicado pelo fluxo FTP do frontend.

## Verificação local

Execute `node --test services/checkout/server.test.mjs` na raiz do projeto. Os testes usam um provedor simulado e um PDF de teste. Nenhuma chamada financeira é realizada.

## Preparação do servidor

Disponibilize um processo Node 24 persistente atrás de proxy HTTPS na mesma origem do site, encaminhando somente `/checkout-api/` ao processo local. A hospedagem estática atual, sozinha, não executa este serviço. Configure as variáveis no ambiente privado do servidor.

- `GEB_CHECKOUT_ENABLED=1` após homologação e autorização comercial
- `GEB_CHECKOUT_ORIGIN=https://geblivros.grupoeduardabispo.com.br`
- `INFINITEPAY_HANDLE` e `INFINITEPAY_API_KEY` da conta responsável
- `GEB_CHECKOUT_CATALOG` caminho absoluto de um JSON privado
- `GEB_CHECKOUT_DB` caminho absoluto de banco SQLite privado com diretório gravável
- `PORT` opcional, padrão 3080

O catálogo privado deve conter o produto identificado por 282 com os campos `title`, `priceCents` (990), `pdf` (caminho absoluto privado), `sha256` (hash do PDF aprovado) e `approved` (true somente após aprovação). Mantenha PDF, banco, chave e catálogo fora da raiz pública. Restrinja permissões, configure backups e proteja o acesso administrativo.

## Fluxo

O formulário confirma o produto. O servidor cria um pedido com valor do catálogo privado e solicita um link de pagamento de uso único. O retorno e a notificação consultam a API de confirmação. O download exige pagamento confirmado e sessão do navegador. O valor recebido da API é comparado ao valor original do pedido. As taxas de parcelamento podem alterar o total pago.

A sessão expira em 24 horas. Para perda de sessão, prepare atendimento e recuperação de acesso mediante verificação de identidade e pagamento. Para estornos, confirme no painel do provedor e suspenda manualmente o pedido no banco com `UPDATE orders SET revoked=1 WHERE id=?` por ferramenta administrativa segura. O serviço ainda não automatiza estornos, recuperação de acesso, e-mail ou emissão fiscal. Antes da abertura comercial, estabeleça esses procedimentos, política de privacidade, atendimento e condições de venda.

## Homologação

1. Formalizar titularidade e aprovação da edição 1.2 e do preço. Confirmar que o PDF privado corresponde ao hash.
2. Provisionar o serviço, HTTPS, armazenamento privado, backups, limites de tráfego e monitoramento.
3. Criar a chave no painel da conta e configurar no ambiente privado. A InfinitePay não oferece sandbox. Qualquer teste real exige autorização para cobrança e eventual estorno.
4. Validar retorno, webhook, valor, download, reenvio de notificação, perda de sessão e estorno em ambiente controlado.
5. Alterar apenas o registro do botão do produto em `assets/acesso-v1.js` para modo paid, enabled true e URL `https://geblivros.grupoeduardabispo.com.br/checkout-api/start?product=282`. Conferir a página pública após publicação.

Documentação do provedor https://www.infinitepay.io/checkout-documentacao
