# Horus OS

A operação da agência Horus dentro do Claude Code: o núcleo de regras e método, a memória do negócio, os fluxos que
fazem site, Google, anúncio, conteúdo e venda, e o Hounder, o CRM que liga tudo ao WhatsApp e ao Instagram.

## Onde está cada coisa

| Pasta | O que guarda |
|---|---|
| `CLAUDE.md` | O núcleo: constituição, método, escrita, operação, mapa dos fluxos. Carrega em toda conversa |
| `AGENTS.md` | O mesmo núcleo para o Codex e o Agy, gerado por `npm run agentes` |
| `.claude/` | Skills (índice, fluxos e revisão em `skills/README.md`), regras por pasta (`rules/`), hooks (`hooks/`), subagentes e configuração |
| `.agents/skills/` | Espelho das skills para o Codex e o Agy, gerado |
| `_memoria/` | Doutrina e contexto da casa: empresa, preferências, estratégia, comercial, integridade, design, conteúdo, prospecção e tráfego |
| `_conhecimento/network/` | O oráculo do network (privado) |
| `_conselho/` | Cargos, mentes e os registros das sessões do Conselho |
| `_biblioteca/` | Acervo reutilizável: motion, modelos de carrossel, Cannonball e Squads |
| `_gestao/` | Interno e sensível (plano, contratos, catálogo). Fora do Git |
| `clientes/` | Uma pasta por cliente em andamento, com a tabela e as arquivadas em `clientes/README.md`; `_leads/` e `_prototipos/` para quem ainda não fechou |
| `marketing/` | Conteúdo da própria Horus (posts, fixados, notas) |
| `identidade/` | A marca da Horus: brandbook, logo, papelaria e o molde do Instagram |
| `referencias/` | Tudo o que é estudo de fora: `sites/`, `conteudo/` e `inspiracoes/` |
| `produtos/` | O que a Horus vende ou demonstra: o painel do cliente e o CRM hospedável |
| `ferramentas/` | Ferramentas internas: Hounder e Farejador, social, Maps, MCP de prospecção, Agy, agentes e manutenção |
| `site/` e `portfolio/` | O site institucional e os sites conceituais |
| `templates/` e `equipe/` | Moldes (contrato, sites, presença Google) e as funções da equipe |
| `saidas/` e `dados/` | O que as skills geram e o que chega para processar. Fora do Git |

Cada pasta da raiz tem um `README.md` (ou `CLAUDE.md`) que diz o que guarda, subpasta por subpasta, e o que não guarda.

## Como manter organizado

- **Cada coisa no lugar do mapa.** Arquivo novo nasce na pasta que a tabela acima diz. Pasta nova na raiz só depois de
  ganhar uma linha nela; o hook `lugar` barra o arquivo solto e a pasta fora do mapa.
- **Nomes** em minúsculas, com hífen e sem acento; data na frente quando o arquivo é de um dia (`2026-11-25-assunto.md`).
  Nada de "final", "v2-novo" ou "(1)".
- **Versão de antes é commit**, nunca pasta de cópia (`versoes/`, `antes-*`).
- **O que é gerado** (relatório, print, conferência) vai para `saidas/`, fora do Git. Entrega do cliente vai para a
  pasta dele.
- **Cliente que sai** perde a pasta e ganha uma linha em "Arquivadas", com o comando para voltar.
- **A conferência:** `npm run organizacao` acusa o que está fora do lugar e diz onde deveria estar. A `/salvar` roda antes
  de cada commit, e a varredura do `/atualizar` também.

## Segurança em código

Os hooks de `.claude/hooks/` rodam sozinhos:
- **`guarda`:** bloqueia zip errado de deploy, apagar em `_gestao/` sem o ok do Marcelo e push forçado no `main`, e varre
  os termos vetados antes do deploy de cliente regulado (o conselho vem da tabela de `clientes/README.md`).
- **`conferir-deploy`:** testa cada arquivo da página publicada.
- **`lugar`:** barra arquivo solto e pasta nova fora do mapa na raiz.
- **`portas`:** aponta o fluxo certo quando o pedido é decisão, reunião, site ou mensagem.

Fora do Claude Code, use `node ferramentas/agentes/checar.mjs compliance <cliente>` ou `deploy <url>`.

## Máquina nova

Clone, rode `npm install` e abra o `claude` na pasta. Recrie à mão o que fica fora do Git:
- `.mcp.json` (chave do Firecrawl);
- `.claude/settings.local.json`;
- `_gestao/`.

Para as dependências de terceiros (impeccable, Cannonball, Pronto), o `.gitignore` traz o comando de cada uma. O motor de
vídeo da `/assistir-video` se instala com `pip install watch-skill`.

## Comandos

- `npm run organizacao`: confere a organização do repositório.
- `npm run sondas`: manda os pedidos típicos (site, reunião, mensagem, decisão, ajuste, cliente que fechou) a um Claude
  novo, só com leitura, e mostra o fluxo que cada um pegou. Cada sonda é uma conversa inteira e gasta o limite da conta
  como uma conversa sua: a rodada das seis, em 26/11, leu cerca de 2 milhões de tokens. Rode depois de mexer no núcleo,
  numa skill ou num hook, e só a sonda do que mudou (`npm run sondas -- mensagem`).
- `npm run agentes`: regenera o `AGENTS.md` e o espelho das skills depois de mexer no núcleo ou numa skill.
- `npm run farejador`: liga o Farejador (dentro de `ferramentas/hound-dog/`).
- `npm run conta-claude -- <Nome>`: conta Claude de um operador do Hounder.
- `npm run scraper`: servidor local do Maps.
