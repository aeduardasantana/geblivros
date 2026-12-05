# GEB Livros — Plataforma v1 (homologação)
## Escopo desta entrega
A página `homologacao/index.html` contém um protótipo estático de catálogo, busca, filtro, carrinho, total em centavos e revisão de pedido, com seleção de provedor prevista para Brasil/exterior. Os itens são fictícios. Não há cobrança, gravação de pedidos, coleta de dados pessoais nem entrega. A branch de desenvolvimento não dispara o workflow de produção existente.
## Arquitetura proposta
- GitHub: código, templates de LP, ativos públicos e versionamento. Nunca guardar arquivos vendidos, dados pessoais ou segredos.
- Locaweb: frontend e backend PHP/MySQL, sujeito a teste de PHP, TLS, permissões, banco e roteamento.
- Servidor: catálogo e valores oficiais, pedidos, clientes, itens, pagamentos, direitos de acesso, eventos e auditoria. Criar pedidos com valor determinado no servidor; estados pendente, confirmado, cancelado, reembolsado. Não conceder acesso por redirect do navegador.
- Adaptadores de pagamentos: InfinitePay Brasil e PayPal exterior são candidatos, não integrações ativas; validar meios, moedas, tarifas, documentação, confirmação verificável e disponibilidade antes de implementar. Reaproveitar configuração anterior apenas após inventário e validação.
- Entrega: arquivos privados fora da raiz pública (ou armazenamento privado), autorização por compra confirmada, acesso autenticado e links temporários quando aplicável. E-mail transacional e suporte; revogação quando cabível.
- Administração: autenticação, controle de acesso por papel, catálogo, pedidos, clientes, relatórios, logs sem segredos.
## Próximos passos
1. Testar protótipo no navegador: busca com/sem acentos, filtro, adição, remoção, totais, revisão, país e bloqueio de simulação sem aceite; verificar mobile e teclado.
2. Confirmar domínio efetivo: arquivo GEB-Livros.txt informa livros.grupoeduardabispo.com.br; README atual informa geblivros.grupoeduardabispo.com.br; CNAME informa materiais.grupoeduardabispo.com.br. Não alterar DNS nem CNAME até validar.
3. Validar hospedagem PHP/MySQL e isolar homologação da produção. Não alterar credenciais, workflows ou infraestrutura existente nesta etapa.
4. Implementar modelo de dados, endpoints internos e pedidos de teste com provedor simulado exclusivamente em homologação.
5. Implementar área de cliente e administração; testar autorização e impedir acesso a arquivos sem compra.
6. Cadastrar produtos reais com autorização, metadados, preços, termos de licença, formato e entrega revisados.
7. Somente então validar e conectar pagamentos reais; verificar retorno assinado/autêntico conforme provedor, reconciliação, idempotência, cancelamento e reembolso. Realizar teste ponta a ponta antes de habilitar vendas.
## Limites
Nenhuma API de pagamento foi configurada. O protótipo não constitui checkout operacional nem foi homologado em navegador. Nenhuma mudança deve ser incorporada à main sem revisão.

## Atualização — 2026-12-05
Domínio oficial indicado pela direção: https://geblivros.grupoeduardabispo.com.br/. CNAME e DNS não alterados; publicação e resolução do domínio ainda precisam ser confirmadas.
O protótipo agora usa `homologacao/api.php`, que calcula os valores no servidor, valida os itens e o aceite, exige token de sessão, evita repetição da mesma operação e grava pedidos fictícios temporariamente na sessão PHP. Não há persistência MySQL, pagamento, dados pessoais ou entrega. `docs/schema-proposto.sql` contém modelo inicial de sete tabelas, ainda não aplicado. Requisitos de homologação: PHP 7.3+ com sessões funcionais (preferir versão suportada), HTTPS, testes de catálogo, pedidos, repetição, isolamento de sessões e mobile. A implantação está restrita à branch de desenvolvimento; não há URL de preview ativa.
