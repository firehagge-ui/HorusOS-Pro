# dados/ — drop zone

Solte aqui qualquer arquivo que você quer que o Horus OS leia uma vez: CSV
de exportação do Google Ads, planilha de vendas, PDF de contrato,
transcrição de reunião, print de relatório.

A `/relatorio-ads` lê direto dessa pasta. Para o resto, basta pedir
("lê a planilha que deixei em dados/") e o Claude devolve o resumo.

Não é arquivo final — é entrada. O que importa do que tá aqui vai para a
pasta do cliente (`clientes/<nome>/`), para `_memoria/`, `marketing/` ou
`saidas/`.

Quando você tiver MCPs de armazenamento conectados (Google Drive,
Notion), pode pedir pro Claude buscar os arquivos direto da fonte — sem
precisar baixar nada pra cá.
