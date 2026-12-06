# Prévia V1

Publicação isolada prevista em https://geblivros.grupoeduardabispo.com.br/previa-v1/ via workflow da branch dev/plataforma-v1. O deploy copia somente o frontend validado, sem PHP, documentos, planilhas ou arquivos de leitura. O diretório de produção principal e a branch main não são alterados. A URL só deve ser anunciada como funcional após confirmação do workflow e verificação HTTP. A prévia é pública, não indexável (noindex), com CTAs desabilitados até validação editorial e de direitos.

## Correção de marca — V1.0.2
O deploy anterior concluiu FTP, mas a auditoria HTTP falhou: o arquivo original com extensão PNG não apresentava assinatura PNG. O build normaliza a imagem original se decodificável (incluindo base64); se ilegível, gera uma identificação tipográfica provisória, preservando o original no repositório. A auditoria continua exigindo PNG válido e igualdade de bytes entre build e servidor. A marca provisória não equivale ao logotipo oficial.
