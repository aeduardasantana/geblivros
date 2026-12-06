# Acesso inicial gratuito — decisão da direção

CTA padrão: `GRATUITO HOJE`. Sem checkout, cadastro obrigatório ou cobrança na modalidade direta, quando autorizada pela licença. Todos os CTAs e valores da LP usam `assets/acesso-v1.js`. Para ativar, definir `enabled: true`, URL HTTPS da cópia de leitura e `mode: free`. O preço comercial permanece visível e inalterado nos dois modos; a gratuidade é indicada no CTA. Para migrar, alterar `mode: paid` e URL de checkout, sem alterar o preço nem a copy; retirar acesso público ao arquivo gratuito quando necessário. Nunca publicar credenciais, originais editáveis ou pasta inteira.

## Liberação pendente
- Finanças e Casamento: a licença PLR consultada permite doação a assinantes, mas não explicita distribuição pública anônima. Confirmar a modalidade direta ou usar fluxo de assinantes autorizado; verificar versão final em português. 
- Metas em Ação: certificado genérico permite doação de originais, mas aviso do livro reserva direitos e a vinculação não está comprovada. Confirmar antes de disponibilizar.
- Não foram alteradas permissões do Drive. As três ofertas continuam em prévia, com CTA desativado e aviso claro. Preços comerciais visíveis nas LPs e no índice de homologação, inclusive na modalidade gratuita. Site em produção intacto.

## Atualização de acesso — decisão da direção
Estado inicial de todos os 82 produtos: `coming_soon`, `enabled: false`, sem URL. CTA visível `DISPONÍVEL EM BREVE`. Os preços comerciais não mudam. O build da prévia normaliza os dois botões estáticos de cada LP, inclusive sem JavaScript; o controlador compartilhado exibe o mesmo estado. Quando autorizada a distribuição, alterar individualmente o modo para `free` ou `paid` e configurar a URL, sem reconstruir a página. Botão do catálogo continua sendo navegação para a LP.
