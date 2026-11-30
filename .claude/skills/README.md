# Skills da Horus: índice e revisão

Uma linha por skill: o estado na lista do modelo, o que faz e o veredito da revisão de 25/11/2026.
O estado mora em `.claude/settings.json` (`skillOverrides`; ausente = ligada) e o menu `/skills` mostra e troca:

- **ligada:** nome e descrição na lista;
- **só o nome:** o Claude vê o nome e chama quando um fluxo, uma regra ou o pedido manda;
- **só pelo comando:** fora da lista do modelo, roda quando o Marcelo digita `/nome`.

## Os fluxos (a porta de entrada de cada trabalho)

Você lembra da porta; o fluxo chama o resto na etapa certa.

| Trabalho | Porta | O que o fluxo chama |
|---|---|---|
| Lead e mensagem | esteira do Hounder e `/prospeccao` | `prospecta-maps`, o revisor, a pesquisa de 09/10 |
| Reunião, proposta e fechamento | `/reuniao` | `/diagnosticar`, catálogo, network, `/criar-site` (esboço), `/conselho`, `/prospeccao`, `/novo-projeto` |
| Cliente que fechou | `/novo-projeto` | contrato padrão, Hounder, a foto do antes, o primeiro passo da entrega |
| Site | `/criar-site` | `/estudar-site`, `kit-buscar`, `kit-tipo`, `kit-cor`, `ui-ux-pro-max`, `/impeccable`, `/assistir-video`, `/verificar`, `/ver-no-celular` |
| Google do cliente | `/seo` | `responder-avaliacoes`, `anuncio-google`, `relatorio-ads` |
| Post da Horus | `/pauta` → `/carrossel` | `/assistir-video` para reel de referência |
| Fechar caso e aprender | `/atualizar` | `npm run organizacao`, a varredura |

**Skill nova** passa pelas mesmas perguntas antes de entrar:
- É necessária, ou repete uma skill ou doutrina da casa?
- Deixa julgar, ou trava o caso real?
- Deveria ser referência de um fluxo (arquivo de consulta), ou código (hook, script)?

Entra com o estado definido e uma linha aqui; fica ligada só a que tem uso ou fluxo que a chame. O `npm run organizacao`
acusa skill sem linha aqui, linha sem skill e instrução que manda usar uma skill que não existe mais.

**Skill para sair** passa por uma pergunta antes: ela vira etapa de um fluxo? Falta de uso não prova falta de valor
("as skills não foram usadas porque eram muitas e eu não lembrava delas", Marcelo, 26/11/2026). Sai só a que repete
outra skill, a que a casa não vende ou a que quebra uma regra; a que serve entra no fluxo do trabalho dela. Quem sai
ganha linha em "O que saiu", e cada arquivo que a citava aponta para a substituta.

## Operação

| Skill | Estado | O que faz | Revisão |
|---|---|---|---|
| `abrir` | só o nome | abre o dia com as tarefas do Hounder | necessária; não depende mais da `/instalar` |
| `salvar` | ligada | commit e push | roda a conferência de organização antes do commit |
| `atualizar` | ligada | retrospectiva e varredura da memória | a mais usada (30 sessões); lê resultado real; voltou a conferir a estrutura das pastas, como no original do MazyOS |
| `verificar` | ligada | evidência antes de "pronto" | portão de valor; o tom de acusação virou pendência dita; detector corrigido |
| `ver-no-celular` | ligada | site local no celular | funcional |
| `novo-projeto` | ligada | abre cliente que fechou ou a pasta de lead e projeto | ganhou o roteiro de entrada (contrato, entrada, acessos, foto do antes) e nasce no lugar do mapa |
| `criacao-canonica-de-skills` | só pelo comando | método pesado para refatorar skill | rara; fica para o Marcelo chamar |

## Decisão e venda

| Skill | Estado | O que faz | Revisão |
|---|---|---|---|
| `reuniao` | ligada | da reunião marcada ao contrato: o caso, o negócio, preço, demo, a folha de uma página e o depois | nova: junta o que estava espalhado em `comercial.md`, network e nas preparações reais (Aion, Paralela, MB, Wagner) |
| `diagnosticar` | ligada | problema aberto antes da solução | nova; a porta de decisão (hook `portas`) chama, e a `/reuniao` usa na etapa 2 |
| `conselho` | ligada | porta única das lentes de decisão, em quatro modos | quatro descrições viraram uma |
| `debate`, `consultar`, `comparar` | só o nome | modos do Conselho | `consultar` e `comparar` citavam comandos que não existem; corrigido |

## Comercial

| Skill | Estado | O que faz | Revisão |
|---|---|---|---|
| `prospeccao` | ligada | porta de toda mensagem | descrição de 984 para 539 caracteres; citações de skills extintas saíram; o Farejador lê os arquivos dela |
| `prospecta-maps` | só o nome | lista de leads pelo Maps, com CNPJ | funcional e já com graus de liberdade; o Farejador lê os arquivos dela |
| `email-profissional` | só o nome | e-mail longo e formal | cede a mensagem de lead e cliente para a `prospeccao` |

## Google e anúncio

| Skill | Estado | O que faz | Revisão |
|---|---|---|---|
| `seo` | ligada | Google, perfil da empresa, GEO | lia a Horus no lugar do cliente e exigia 8 passos em todo pedido; agora parte da pasta do cliente e usa os passos que mudam a decisão |
| `anuncio-google` | só o nome | campanha de Google Ads em CSV | parte do cliente e do manual de tráfego da casa |
| `relatorio-ads` | só o nome | relatório semanal de anúncio | parte do cliente e da régua do CPA; a mensagem vai pela `prospeccao` |
| `responder-avaliacoes` | só o nome | resposta a avaliação do Google | tom da marca do cliente e sigilo de paciente em cliente de saúde |

## Site

| Skill | Estado | O que faz | Revisão |
|---|---|---|---|
| `criar-site` | ligada | o fluxo do site em sete etapas e quatro modos, do pedido ao link no ar | virou o fluxo inteiro; ganhou mockup ao código, comps no ChatGPT e a entrega ao cliente |
| `estudar-site` | ligada | teardown de referência | funcional; grava em `referencias/sites/` |
| `impeccable` | ligada | qualidade de UI, detector, 4 subagentes | motor de qualidade (terceiro, fora do Git) |
| `kit-buscar`, `kit-tipo` | só o nome | acervo de peças e licença de fonte | a `/criar-site` chama as duas |
| `kit-montar`, `kit-cor`, `kit-ingerir`, `kit-adaptar`, `kit-curar`, `kit-prompt`, `kit-otimizar-3d` | só o nome | o resto do acervo Cannonball | se chamam entre si e custam só o nome na lista |
| `lab` | só pelo comando | laboratório 3D local | ferramenta do Marcelo |

## Conteúdo e vídeo

| Skill | Estado | O que faz | Revisão |
|---|---|---|---|
| `pauta` | ligada | 3 casos reais da semana | fluxo de 13/11; funcional |
| `carrossel` | ligada | do esboço ao post agendado | fluxo de 13/11; detector corrigido; o Farejador lê o passo 4 |
| `assistir-video` | ligada | assiste vídeo e confere o que se mexe | nova: juntou as dez do pacote watch; motor conferido num reel real em 25/11 |
| `midia` | só o nome | conversa com o agente Mídia | o planejamento da semana saiu (desligado desde 13/11) |

## Fora do repositório (o estado vale só nesta pasta)

- **Usuário:** `ui-ux-pro-max` só o nome (a `/criar-site` chama quando a marca é vaga). Orca: `orca-cli` ligada;
  `orca-computer-use` e `orchestration` só o nome.
- **Conta claude.ai:**
  - `anthropic-skills:atualizar` desligada: é a cópia antiga da `atualizar`;
  - `chrome-browser`, `morning` e `import-memory` só pelo comando: repetem outra skill;
  - `deep-research` ligada;
  - as demais só o nome.
- **Embutidas no Claude Code:**
  - `update-config` e `claude-in-chrome` ligadas;
  - `init`, `keybindings-help` e `fewer-permission-prompts` só pelo comando: reescrevem o núcleo ou ampliam permissão;
  - as demais só o nome.

## O que saiu em 25/11/2026, e onde foi parar

Nenhuma rodou entre 27/08 e 23/11, e a causa não era só a falta de uso: eram skills soltas, que ninguém lembrava de
chamar. O que servia virou etapa de um fluxo; o resto saiu e volta pelo Git (`git checkout 2a387f4^ -- .claude/skills/<nome>`).

| Era | O que fazia | Onde foi parar |
|---|---|---|
| `watch`, `watching-videos`, `video-memory`, `asking-with-evidence`, `extracting-structure`, `configuring-vision`, `learning-from-mistakes`, `recovering-from-errors`, `sharing-results`, `the-loop` | Dez portas do mesmo motor de vídeo (`watch-skill`) | Viraram uma, a `/assistir-video` |
| `image-to-code-skill` | Seguir a imagem à risca no código | `criar-site/references/do-mockup-ao-codigo.md` |
| `imagegen-frontend-web` | Uma imagem por seção para aprovar a direção | `criar-site/references/comps-no-chatgpt.md` |
| `scrollcraft` | Site em que a rolagem toca um vídeo quadro a quadro | `_biblioteca/motion/scrollcraft/`, técnica da etapa de construção |
| `taste-skill`, `gpt-tasteskill` | Gerador de site com verificador em navegador | O verificador a casa já tinha (`conferencia-no-ar.cjs`, na etapa de conferência). O resto inventava horário, preço e contato de exemplo, o que a integridade proíbe |
| `frontend-design`, `design-dna` | Princípios de design e extração de tokens de referência | A doutrina de `_memoria/design/` e a `/estudar-site` cobrem |
| `brandkit` | Pranchas de identidade visual por imagem | Saiu: a casa não vende identidade. Volta pelo Git quando vender |
| `imagegen-frontend-mobile` | Telas de app | Saiu: a casa não faz app |
| `shadcn` | Componentes React | Saiu: os sites são HTML puro e o Hounder não usa shadcn |
| `output-skill` | Contra resposta cortada | Saiu: o modelo atual não precisa |
| `analisar-dados`, `instalar`, `mapear-rotinas` | Análise genérica, instalação do molde e criar skill sozinho | Saíram: o Claude analisa sem skill, a instalação já foi feita, e skill nova passa pela régua acima |
