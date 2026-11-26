# Índice das skills — Horus OS

Mapa de todas as skills instaladas, por função. Não é skill (não tem `SKILL.md`), é
índice. Detalhe de estilo visual continua em `identidade/catalogo-estilos.md`; regra de
roteamento de estilo e precedência das `kit-*` no `CLAUDE.md`.

> Atualizado em 09/11/2026 — 57 skills locais, 11 desligadas em `skillOverrides`. Ao criar/instalar
> skill nova, adicionar aqui.

## Operação da casa
| Skill | Pra quê |
|---|---|
| `abrir` | carrega a memória e abre a sessão de trabalho |
| `salvar` | commit + push (backup no GitHub) |
| `atualizar` | retrospectiva (o que o Marcelo corrigiu, escolheu e elogiou nas conversas vira regra, checklist ou script; script `mensagens-do-marcelo.cjs`) + varredura e reconciliação da memória com o estado real |
| `instalar` | primeiro setup do Horus OS |
| `novo-projeto` | cria pasta de projeto/cliente com CLAUDE.md dedicado |
| `mapear-rotinas` | entrevista e gera skills personalizadas |
| `verificar` | verificação obrigatória antes de declarar pronto |
| `ver-no-celular` | serve site local na rede pra abrir no celular (preview antes de publicar) |
| `criacao-canonica-de-skills` | método pesado e auditor mecânico pra refatorar skill que não funciona ou transformar base grande em skill (veio do MazyOS, 09/11/2026); skill simples segue a skill-creator nativa |

## Decisão (Conselho)
| Skill | Pra quê |
|---|---|
| `conselho` | sessão completa de deliberação |
| `debate` | versão leve, só o debate entre cargos |
| `consultar` | uma mente/cargo só |
| `comparar` | duas mentes lado a lado |

## Site — fluxo
| Skill | Pra quê |
|---|---|
| `criar-site` | orquestra o site do zero (pré-voo → estudo → plano → build → verificar) |
| `estudar-site` | teardown de referência (URL ou imagem) |

## Acervo de peças (cannonball — ver precedência no CLAUDE.md)
| Skill | Pra quê |
|---|---|
| `kit-buscar` | "o que já tenho pronto?" — roda ANTES de gerar do zero |
| `kit-ingerir` | guarda peça nova no acervo |
| `kit-montar` | compõe site a partir do acervo (dentro da /criar-site, não no lugar dela) |
| `kit-curar` | saúde do acervo (duplicata, ficha ruim, import quebrado) |
| `kit-adaptar` | lê/traduz/adapta prompt de site de fora |
| `kit-prompt` | gera prompt de construção pra outra ferramenta |
| `kit-cor` | paleta (⚠️ `_memoria/design/20-cor.md` vence) |
| `kit-tipo` | tipografia + **licença de fonte** (a parte exclusiva; resto: `10-tipografia.md` vence) |
| `kit-otimizar-3d` | otimização de cena WebGL/three.js pra mobile |
| `lab` | laboratório 3D local (exige Node) |

## Conteúdo e atendimento
| Skill | Pra quê |
|---|---|
| `carrossel` | central de post: pauta por tendência → formato e gancho → fala humana → ChatGPT pelo Chrome → HTML→PNG → checklist; estuda post/reel de referência (10/10/2026) |
| `email-profissional` | rascunho de email calibrado |
| `responder-avaliacoes` | resposta a avaliações |
| `midia` | agente de social media (Mídia): planeja, escreve e publica o Instagram aprovado |
| `prospeccao` | a porta de toda mensagem pra lead ou cliente: primeira mensagem, conversa com o lead que respondeu e mensagem pra cliente, alinhada à pesquisa de 09/10 e à fala humana (junta `revisar-mensagem`, `responder-lead` e a fala humana da `carrossel`, 03/11/2026) |
| `prospecta-maps` | lista de leads pelo Google Maps com CNPJ conferido, pra triagem da esteira, ao lado do Spark (veio do MazyOS, 09/11/2026; travas da Horus no topo da skill) |

## Marketing e dados
| Skill | Pra quê |
|---|---|
| `seo` | fluxo SEO/GEO/Google Ads em 8 passos |
| `anuncio-google` | estrutura de campanha Google Ads (CSV) |
| `relatorio-ads` | relatório de tráfego pago |
| `analisar-dados` | resumo executivo de arquivo de dados |

## Design tooling (meta-skills, direção e auditoria)
| Skill | Pra quê |
|---|---|
| `impeccable` | design/redesign/auditoria de UI (detector é prova; ver seção no CLAUDE.md) |
| `design-dna` | extrai/define/aplica identidade em 3 dimensões |
| `frontend-design` | direção de design anti-template (Anthropic) |
| `taste-skill` | anti-slop pra landing/portfólio |
| `gpt-tasteskill` | motion GSAP + randomização de layout |
| `scrollcraft` | landing scroll-driven premium |
| `shadcn` | componentes React/Tailwind (só projeto React) |
| `brandkit` | boards de brand guidelines |
| `image-to-code-skill` | imagem → código de site |
| `imagegen-frontend-web` / `imagegen-frontend-mobile` | referências de design por imagem |
| `output-skill` | utilitário de saída (desligado) |

## Estilos de marca (escolher UM por peça — ver catalogo-estilos.md)
Removidos em 09/11/2026 a pedido do Marcelo. A marca do cliente e `_memoria/design/` definem o visual.

## Engavetadas pelo Marcelo (não listar, não sugerir, não apontar no /atualizar)
As pastas continuam em `.claude/skills/`, mas estão **engavetadas por decisão do Marcelo**. Não são
pendência de documentação: o `/atualizar` não deve mais propor listá-las.
`asking-with-evidence` · `configuring-vision` · `extracting-structure` · `learning-from-mistakes` ·
`recovering-from-errors` · `sharing-results` · `the-loop` · `video-memory` · `watch` · `watching-videos`
(registrado em 01/10/2026).

## Geração de mídia — REMOVIDA em 07/09/2026
🔴 O Higgsfield foi **abandonado** (decisão do Marcelo) e as 8 skills `higgsfield-*` foram
arrancadas de `.claude/skills/`. Não reinstalar, não recomendar. Geração de imagem hoje é
só **ChatGPT manual**: o Marcelo gera e traz o arquivo; o Horus OS não gera imagem sozinho.
Detalhe no `CLAUDE.md` da raiz, seção "Geração de mídia".

---

**Dependências gitignoradas** (não versionadas, reinstalar por comando): `impeccable/`
(`npx --yes impeccable@4.8.2 install -y --providers=claude --project` (depois conferir os hooks em `.claude/settings.json`), `taste-skill/assets/` (34 MB, baixar de `Leonxlnx/taste-skill`)). As `kit-*` são versionadas (adaptadas e vinculadas ao
nosso acervo); o motor pristino fica em `_biblioteca/cannonball/` (gitignorado).

## Estado de cada skill na lista do modelo (B v1.1)

Definido em `.claude/settings.json`, chave `skillOverrides` (ausente = ligada). As 11 desligadas de antes continuam em `settings.local.json`. Skill nova entra com o estado definido e uma linha aqui; fica ligada só a que tem uso ou regra que a chame. O menu `/skills` mostra e troca o estado.

### Ligadas (descrição inteira na lista do modelo) (17)

- `orca-cli` (usuário): Uso real nas sessões do Orca.
- `atualizar` (projeto): Uso real (a mais usada da casa).
- `carrossel` (projeto): Uso real; o Farejador lê os arquivos dela pelo caminho.
- `conselho` (projeto): Vira a porta única do Conselho: a descrição nova cobre os quatro modos.
- `criar-site` (projeto): Orquestra o site do zero; chama estudar-site e novo-projeto.
- `estudar-site` (projeto): Passo obrigatório da criar-site e de toda referência.
- `impeccable` (projeto): Motor de qualidade de site: hooks, detector e 4 subagentes dependem dela.
- `pauta` (projeto): Fluxo do post da Horus desde 13/11.
- `prospeccao` (projeto): Porta de toda mensagem; o Farejador lê os arquivos dela pelo caminho.
- `salvar` (projeto): Uso real; o Marcelo pede em palavras e por /salvar.
- `seo` (projeto): Uso real; chama anuncio-google, relatorio-ads e responder-avaliacoes.
- `ver-no-celular` (projeto): Uso real logo depois de montar site.
- `verificar` (projeto): Obrigatória antes de "pronto"; ganha o portão de valor.
- `update-config` (Claude Code): Uso real; avisa que automação pede hook, não memória.
- `claude-in-chrome` (Claude Code): Uso real (Instagram e ChatGPT no Chrome do Marcelo).
- `anthropic-skills:deep-research` (conta claude.ai): Uso real em pesquisa profunda.
- `diagnosticar` (projeto): Nova em B: a porta do problema aberto.

### Só o nome na lista (o Claude chama quando outra skill, uma regra ou o pedido manda) (46)

- `orca-computer-use` (usuário): Só serve dentro do Orca.
- `orchestration` (usuário): Só serve dentro do Orca; hoje ocupa 869 caracteres.
- `abrir` (projeto): O Marcelo chama por /abrir; citada pela atualizar.
- `anuncio-google` (projeto): Passo da seo e do tráfego; sem cliente de anúncio ainda.
- `comparar` (projeto): Modo da porta do Conselho.
- `consultar` (projeto): Modo da porta do Conselho; citada pela carrossel e pela prospeccao.
- `debate` (projeto): Modo da porta do Conselho.
- `email-profissional` (projeto): Citada pela relatorio-ads; toda mensagem passa antes pela prospeccao.
- `kit-adaptar` (projeto): Parte do kit; as kit se chamam entre si.
- `kit-buscar` (projeto): A regra de site manda rodar antes de gerar hero ou seção.
- `kit-cor` (projeto): Citada pela regra de site e pelas outras kit.
- `kit-curar` (projeto): Parte do kit.
- `kit-ingerir` (projeto): Citada pela kit-buscar.
- `kit-montar` (projeto): Citada pela regra de site e pelas outras kit.
- `kit-otimizar-3d` (projeto): Parte do kit; nunca usada, e hoje a descrição dela ocupa 1.021 caracteres.
- `kit-prompt` (projeto): Parte do kit.
- `kit-tipo` (projeto): A regra de site manda usar sempre a checagem de licença de fonte.
- `midia` (projeto): Conversa com o agente Mídia; desde 13/11 o post é manual.
- `novo-projeto` (projeto): Citada pela criar-site.
- `prospecta-maps` (projeto): A busca do Maps está no Hounder desde 10/11; o Farejador lê os arquivos pelo caminho.
- `relatorio-ads` (projeto): Citada pela seo; sem cliente de anúncio ainda.
- `responder-avaliacoes` (projeto): Citada pela seo.
- `taste-skill` (projeto): Citada pela kit-montar; a parte útil já entrou nos antipadrões.
- `vectorgov:pesquisa-juridica` (plugin): Fica como já aparece hoje (o programa já corta a descrição); serve à pesquisa de regra de conselho no compliance.
- `dataviz` (Claude Code): A maior descrição da lista (1.448 caracteres) para 1 uso em 3 meses.
- `artifact-design` (Claude Code): A ferramenta de página já manda carregar antes de escrever.
- `artifact-diagramming` (Claude Code): Idem.
- `artifact-capabilities` (Claude Code): Idem.
- `code-review` (Claude Code): Serve ao mexer no código do Hounder; hoje ocupa 1.217 caracteres.
- `simplify` (Claude Code): Idem.
- `loop` (Claude Code): O Marcelo chama por /loop.
- `schedule` (Claude Code): Rotina na nuvem; rara.
- `claude-api` (Claude Code): Gatilho largo ("sempre que o pedido citar Claude"), e aqui o nome Claude aparece em quase toda conversa.
- `workflow-authoring` (Claude Code): Só quando o Marcelo pede orquestração.
- `run` (Claude Code): Idem.
- `plugin-authoring` (Claude Code): Rara.
- `security-review` (Claude Code): Idem.
- `anthropic-skills:built-in-browser` (conta claude.ai): Só existe no app de desktop.
- `anthropic-skills:computer-use` (conta claude.ai): Só existe no app de desktop.
- `anthropic-skills:docs` (conta claude.ai): Documento; rara.
- `anthropic-skills:docx` (conta claude.ai): Documento; rara.
- `anthropic-skills:google-workspace` (conta claude.ai): Rara.
- `anthropic-skills:pdf` (conta claude.ai): PDF; rara.
- `anthropic-skills:pptx` (conta claude.ai): Documento; rara.
- `anthropic-skills:skill-creator` (conta claude.ai): O núcleo manda seguir a skill-creator nativa ao criar skill.
- `anthropic-skills:xlsx` (conta claude.ai): Documento; rara.

### Só pelo comando (fora da lista do modelo; o Marcelo digita /nome) (20)

- `ui-ux-pro-max` (usuário): Banco de estilos genérico; o estilo vem da marca do cliente e do catálogo da casa.
- `analisar-dados` (projeto): Genérica; o Claude analisa planilha sem skill.
- `brandkit` (projeto): Brand kit em imagem, fora do que a casa vende.
- `criacao-canonica-de-skills` (projeto): Método pesado de manutenção de skill; o Marcelo chama.
- `design-dna` (projeto): Repete a estudar-site, que é o teardown da casa.
- `frontend-design` (projeto): Já incorporada em _memoria/design em 28/07.
- `image-to-code-skill` (projeto): Feita para o Codex.
- `imagegen-frontend-mobile` (projeto): Tela de aplicativo, fora do que a casa vende.
- `imagegen-frontend-web` (projeto): Referência por imagem gerada; a casa estuda concorrente real antes.
- `instalar` (projeto): Setup já feito; reescreve o núcleo e a memória.
- `lab` (projeto): Laboratório 3D local; o Marcelo abre.
- `mapear-rotinas` (projeto): Cria skills novas; rodando sozinha, desfaz a consolidação.
- `scrollcraft` (projeto): Repete a doutrina de movimento (60-motion.md e _biblioteca/motion/).
- `shadcn` (projeto): Componente React; os sites da casa são HTML estático.
- `keybindings-help` (Claude Code): Atalho de teclado; o Marcelo chama.
- `fewer-permission-prompts` (Claude Code): Amplia permissões: não pode começar sozinha.
- `init` (Claude Code): Gera um CLAUDE.md novo; o núcleo da casa é curado.
- `anthropic-skills:chrome-browser` (conta claude.ai): Repete a claude-in-chrome.
- `anthropic-skills:import-memory` (conta claude.ai): Uso único.
- `anthropic-skills:morning` (conta claude.ai): Repete a abrir ("começar o dia").

### Desligadas (1)

- `anthropic-skills:atualizar` (conta claude.ai): Cópia antiga da atualizar da casa (76 linhas contra 194): o Claude pode rodar a versão errada.
