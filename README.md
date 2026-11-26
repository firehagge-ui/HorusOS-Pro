# Horus OS

A operação da agência Horus dentro do Claude Code: o núcleo de regras e método, a memória do negócio, as skills que
fazem site, conteúdo, Google, anúncio e prospecção, e o Hounder, o CRM que liga tudo ao WhatsApp e ao Instagram.

## Onde está cada coisa

| Pasta | O que guarda |
|---|---|
| `CLAUDE.md` | O núcleo: constituição, método, escrita, operação e mapa. Carrega em toda conversa |
| `AGENTS.md` | O mesmo núcleo para o Codex e o Agy, gerado por `npm run agentes` |
| `.claude/` | Skills (índice e revisão em `skills/README.md`), regras por pasta (`rules/`), hooks de segurança (`hooks/`), subagentes e configuração |
| `.agents/skills/` | Espelho das skills para o Codex e o Agy, gerado |
| `_memoria/` | Doutrina e contexto da casa: empresa, preferências, estratégia, integridade, design, conteúdo, tráfego, prospecção e os aprendizados |
| `_conhecimento/network/` | O oráculo do network (privado) |
| `_conselho/` | Cargos, mentes e os registros das sessões do Conselho |
| `_biblioteca/` | Acervo reutilizável: peças, motion, Cannonball e Squads |
| `_gestao/` | Interno e sensível (plano, contratos, catálogo). Fora do Git |
| `clientes/` | Uma pasta por cliente; `_leads/` e `_prototipos/` para quem ainda não fechou |
| `marketing/` | Conteúdo da própria Horus (posts, fixados, notas) |
| `identidade/` | A marca da Horus: brandbook, logo, papelaria e o molde do Instagram |
| `referencias/` | Tudo o que é estudo de fora: `sites/`, `conteudo/` e `inspiracoes/` |
| `produtos/` | O que a Horus vende ou demonstra: o painel do cliente e o CRM hospedável |
| `ferramentas/` | Ferramentas internas: Hounder e Farejador, social, maps, MCP de prospecção, Agy, ponte Spark |
| `site/` e `portfolio/` | O site institucional e os sites conceituais |
| `templates/` e `equipe/` | Moldes reutilizáveis e as funções da equipe |
| `saidas/` e `dados/` | O que as skills geram e o que chega para processar. Fora do Git |

## Segurança em código

Os hooks de `.claude/hooks/` rodam sozinhos:
- **`guarda`:** bloqueia zip errado de deploy, apagar em `_gestao/` sem o ok do Marcelo e push forçado no `main`, e varre
  os termos vetados antes do deploy de cliente regulado.
- **`conferir-deploy`:** testa cada arquivo da página publicada.
- **`portas`:** lembra a `/diagnosticar` na decisão aberta e a `/prospeccao` na mensagem.

Fora do Claude Code, use `node ferramentas/agentes/checar.mjs compliance <cliente>` ou `deploy <url>`.

## Máquina nova

Clone, rode `npm install` e abra o `claude` na pasta. Recrie à mão o que fica fora do Git:
- `.mcp.json` (chave do Firecrawl);
- `.claude/settings.local.json`;
- `_gestao/`.

Para as dependências de terceiros (impeccable, Cannonball, Pronto), o `.gitignore` traz o comando de cada uma.

## Comandos

- `npm run agentes`: regenera o `AGENTS.md` e o espelho das skills depois de mexer no núcleo ou numa skill.
- `npm run farejador`: liga o Farejador (dentro de `ferramentas/hound-dog/`).
- `npm run conta-claude -- <Nome>`: conta Claude de um operador do Hounder.
- `npm run scraper`: servidor local do Maps.
