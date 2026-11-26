# ferramentas

Ferramentas internas da Horus: o que roda para a operação. O que se vende ou demonstra para cliente fica em `produtos/`.

| Pasta | O que é | Como liga |
|---|---|---|
| `hound-dog/` | O Hounder (painel e MCP `hound-dog`) e o Farejador. Ler o `CLAUDE.md` de lá antes de mexer | `npm run farejador` |
| `social/` | Agendar e publicar post no Instagram pela Meta | `ferramentas/social/bin/agendar-post.mjs` |
| `maps-local/` | Servidor local da busca do Google Maps | `npm run scraper` |
| `mcp-prospeccao/` | MCP com a checagem de site e o CNPJ | pelo `.mcp.json` |
| `ponte-spark/` | A lista do Spark (planilha publicada) para a triagem | |
| `agy/` | Os pedidos e os testes do Agy | |
| `agentes/` | Gera o `AGENTS.md` e o espelho das skills para o Codex e o Agy; `checar.mjs` faz as travas fora do Claude Code | `npm run agentes` |
| `manutencao/` | A conferência de organização e as sondas de roteamento (pedidos típicos num Claude novo, só leitura; consome o limite da conta) | `npm run organizacao` · `npm run sondas` |
| `3d-grabber/` | Captura de cena 3D de site (terceiro) | |

Ferramenta nova entra com README (o que faz, como liga, onde grava) e uma linha aqui. Script novo que o Marcelo roda
ganha atalho no `package.json` da raiz.
