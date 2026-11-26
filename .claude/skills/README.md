# Skills da Horus: índice e revisão

Uma linha por skill: o estado na lista do modelo, o que faz e o veredito da revisão de 25/11/2026.
O estado mora em `.claude/settings.json` (`skillOverrides`; ausente = ligada) e o menu `/skills` mostra e troca:

- **ligada:** nome e descrição na lista;
- **só o nome:** o Claude vê o nome e chama quando outra skill, uma regra ou o pedido manda;
- **só pelo comando:** fora da lista do modelo, roda quando o Marcelo digita `/nome`.

**Skill nova** passa pelas mesmas perguntas antes de entrar:
- É necessária, ou repete uma skill ou doutrina da casa?
- Deixa julgar, ou trava o caso real?
- Deveria ser referência (arquivo de consulta) ou código (hook, script)?

Entra com o estado definido e uma linha aqui; fica ligada só a que tem uso ou regra que a chame.

## Operação

| Skill | Estado | O que faz | Revisão |
|---|---|---|---|
| `abrir` | só o nome | abre o dia com as tarefas do Hounder | necessária; não depende mais da `/instalar` |
| `salvar` | ligada | commit e push | necessária e funcional |
| `atualizar` | ligada | retrospectiva e varredura da memória | a mais usada (30 sessões); passa a ler resultado real (mensagem respondida, negócio ganho ou perdido, métrica de post) |
| `verificar` | ligada | evidência antes de "pronto" | ganhou o portão de valor; o tom de acusação virou pendência dita; detector corrigido |
| `ver-no-celular` | ligada | site local no celular | funcional |
| `novo-projeto` | só o nome | pasta de cliente ou projeto novo | grava a pasta no Hounder (`pasta_repo`) |
| `criacao-canonica-de-skills` | só pelo comando | método pesado para refatorar skill | rara; fica para o Marcelo chamar |

## Decisão

| Skill | Estado | O que faz | Revisão |
|---|---|---|---|
| `diagnosticar` | ligada | problema aberto antes da solução | nova; a porta de decisão (hook `portas`) chama |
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
| `criar-site` | ligada | site do zero, pesquisa antes do HTML | a ordem ficou, com o motivo e desvio declarado; não trava sem briefing; detector corrigido |
| `estudar-site` | ligada | teardown de referência | funcional; grava em `referencias/sites/` |
| `impeccable` | ligada | qualidade de UI, detector, 4 subagentes | motor de qualidade (terceiro, fora do Git) |
| `kit-buscar`, `kit-tipo` | só o nome | acervo de peças e licença de fonte | a regra de site chama as duas |
| `kit-montar`, `kit-cor`, `kit-ingerir`, `kit-adaptar`, `kit-curar`, `kit-prompt`, `kit-otimizar-3d` | só o nome | o resto do acervo Cannonball | quase sem uso; se chamam entre si e custam só o nome na lista |
| `lab` | só pelo comando | laboratório 3D local | ferramenta do Marcelo |

## Conteúdo

| Skill | Estado | O que faz | Revisão |
|---|---|---|---|
| `pauta` | ligada | 3 casos reais da semana | fluxo de 13/11; funcional |
| `carrossel` | ligada | do esboço ao post agendado | fluxo de 13/11; detector corrigido; o Farejador lê o passo 4 |
| `midia` | só o nome | conversa com o agente Mídia | atualizada: o planejamento da semana saiu (desligado desde 13/11) |

## Fora do repositório (o estado vale só nesta pasta)

- **Usuário:** `ui-ux-pro-max` só pelo comando. Orca: `orca-cli` ligada; `orca-computer-use` e `orchestration` só o nome.
- **Conta claude.ai:**
  - `anthropic-skills:atualizar` desligada: é a cópia antiga da `atualizar`;
  - `chrome-browser`, `morning` e `import-memory` só pelo comando: repetem outra skill;
  - `deep-research` ligada;
  - as demais só o nome.
- **Embutidas no Claude Code:**
  - `update-config` e `claude-in-chrome` ligadas;
  - `init`, `keybindings-help` e `fewer-permission-prompts` só pelo comando: reescrevem o núcleo ou ampliam permissão;
  - as demais só o nome.

## Saíram em 25/11/2026 (voltam pelo histórico do Git)

Nenhuma rodou entre 27/08 e 23/11:
- as 10 engavetadas e a `output-skill`, já desligadas;
- `frontend-design`, `taste-skill` e `gpt-tasteskill`: a doutrina de `_memoria/design/` absorveu o que serviam;
- `design-dna` e `scrollcraft`: repetem a `estudar-site` e a doutrina de movimento;
- `image-to-code-skill`, `imagegen-frontend-web` e `imagegen-frontend-mobile`: feitas para outra ferramenta ou para
  trabalho que a casa não vende;
- `shadcn` (React) e `brandkit`;
- `analisar-dados` (genérica), `instalar` (setup já feito) e `mapear-rotinas` (cria skill sozinha).
