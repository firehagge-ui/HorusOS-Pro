# Hounder (ex-Hound Dog) — contexto e regras (para o Claude)

> Na tela o nome é **Hounder** desde 24/09/2026; no código, nas pastas e no banco continua `hound-dog`.

> O CRM oficial da Hórus. Criado em 17/09/2026 a pedido do Marcelo ("me devolva o CRM 100%
> funcional"), substituindo os protótipos `horus-crm` e `painel-ataque-planta`.
> Painel: https://hound-dog-omega.vercel.app · Banco: Supabase `hound-dog` (sa-east-1).

## A regra que atravessa tudo

**O Hound Dog é a fonte de verdade da operação comercial.** Cliente novo, lead novo, reunião
marcada, valor acertado, estágio que mudou, objeção que apareceu: **atualize no mesmo turno**
com as ferramentas `mcp__hound-dog__*`. Arquivo do cliente (`clientes/<nome>/`) continua sendo
o dossiê longo; o Hound Dog é o estado atual — os dois precisam bater.

O que fica no Hound Dog: quem é, em que estágio está, próxima ação, negócios e dinheiro,
agenda, linha do tempo, conversas do WhatsApp, listas de prospecção, pesquisas de mercado.
O que fica na pasta do cliente: briefing, marca, compliance, arquivos de entrega, planos.

## Travas (herdadas da casa, valem aqui também)

- **Integridade**: nada de número, contato, depoimento ou fato inventado. O que falta vira
  `[FALTA: ...]` ou fica em branco. **Nunca presuma dígito de telefone** (o caso Amparo).
- **Compliance do cliente trava**: em setor regulado (CFO, CFP, CFM, OAB...) nada de promessa,
  superlativo, antes/depois ou depoimento onde o conselho proíbe. O campo `regulado` existe
  para isso e aparece na ficha e no cartão.
- **Nada de disparo em massa** e **nada de bot respondendo sozinho** no WhatsApp.
- **Só conversa de cliente no CRM (30/09/2026):** o Antônio também abre o painel, então conversa pessoal do
  WhatsApp não entra. O Farejador só grava número que bate com uma ficha (`guardarMensagem`), a migração
  `013_so_conversa_de_cliente.sql` apaga o que estava solto, um gatilho apaga conversa que perde a ficha e o RLS
  só deixa o painel ler conversa ligada a ficha. Lead novo que escreve primeiro só aparece depois de virar ficha.
- **Mensagem que não abre (09/10/2026, caso Débora Reis):** quando o WhatsApp entrega uma mensagem que o Farejador
  não consegue decifrar (stub `CIPHERTEXT`), ela entra como `tipo = 'indecifrada'`, sem texto, com atividade "veja no
  celular" e sem acionar o Claude; se o WhatsApp reenviar aberta (mesmo `wa_id`), o texto entra no lugar. Antes sumia
  em silêncio. As chaves usam `makeCacheableSignalKeyStore`, o `getMessage` devolve as nossas mensagens pra reenvio e
  o erro da biblioteca vai pra `farejador/logs/baileys.log` (o logger era `silent`).
- **Disparo de prospecção (24/09/2026):** só sai o que o Marcelo aprovou, texto exato, na tela
  Disparos (`app/js/telas/disparos.js`). O Claude cria o rascunho com `hd_preparar_disparo`
  (tabela `disparos`, `supabase/006_disparos.sql`), sempre com a tabela de verificação. Quem
  envia é o Farejador (`farejador/disparos.mjs`): 10 por dia, 4 a 7 min aleatórios, avisa o
  Marcelo no WhatsApp a cada envio, para o lote no primeiro erro, marca follow-up em 4 dias.
  Resposta a lead que respondeu é do humano.
- **Preço não se manda por mensagem.** Objeção de preço vira convite para conversa ao vivo. **Exceção aprovada pelo
  Marcelo em 09/10/2026 (proposta P3 da pesquisa):** a "quanto custa?" de site responde-se com a faixa da Fase 1
  (R$ 1.200 a R$ 2.000, depende de quantas páginas) e dois horários; o valor fechado continua só na conversa ao vivo.
- Benchmark de network é **referência**, nunca meta nem promessa ao cliente.

## Arquitetura (o mínimo para não quebrar nada)

- `app/` é o painel (HTML/CSS/JS puro, sem build). Uma tela por arquivo em `app/js/telas/`.
  Publicar: `cd app && npx -y vercel@60.0.0 deploy --prod --yes` (o `npx vercel` sem versão falha com ETARGET).
  Depois de publicar, o Marcelo precisa de Ctrl+F5 (aba aberta guarda o JS antigo).
- `app/js/score.js` é compartilhado entre painel e Node (régua de pontuação e leitura de
  planilha). Se mexer nele, mexe nos dois lados ao mesmo tempo.
- `lib/crm.mjs` concentra as regras de escrita (dedupe, score, linha do tempo). O MCP e o
  Farejador passam por ele — não escreva direto na tabela sem motivo.
- `farejador/` roda no PC do Marcelo. `claude.mjs` é quem chama o `claude -p`; `prompts.mjs`
  guarda o que o Claude recebe em cada tarefa; `tarefas.mjs` é o mapa tipo → função.
- Esquema do banco em `supabase/*.sql`, idempotente. Mudou o esquema? `npm run migrar`.
- Segredos em `.segredos/` (senha do banco, acessos). **Nunca versionar, nunca imprimir.**

## Quando o Marcelo pedir algo do CRM

1. `hd_resumo` primeiro (situação real), depois responda.
2. Fez alteração? Diga em uma linha o que mudou. Não peça confirmação para registrar o que
   ele acabou de falar; pergunte só quando faltar dado essencial (nome, data).
3. Dado que veio de pesquisa na web entra com a fonte. Dado que não achou não entra.

## A esteira de prospecção no painel (25 a 27/09/2026)

Lista do Spark → **"Fazer a triagem"** (tela da lista; tarefa `triar_lista`, de 8 em 8: existe? o Spark
acertou? tem gancho? Passa vai pro Novo com tag `triado`, descarta fica na lista com o motivo) →
**"Investigar"** na ficha ou "Investigar Novos" na Esteira (tarefa `investigar_empresa`, seis camadas,
`promptInvestigacao`) → Qualificado com briefing (aba Briefing) + rascunho no Disparos, ou Perdido com motivo →
o Marcelo aprova no Disparos → o Farejador envia. O Conselho só roda quando o Marcelo pede por texto.

- Triagem e investigação usam o **navegador do Farejador** (MCP `navegador` = Playwright com o perfil
  `.navegador/`, fora do Git) e por isso rodam **uma de cada vez** (`USA_NAVEGADOR` em `tarefas.mjs`).
  O perfil não é o Chrome do Marcelo: o Chrome não abre o mesmo perfil em dois programas e bloqueia
  automação no perfil principal. Login (Instagram e Google) uma vez com `npm run navegador`.
- **Qual Claude roda (21/10/2026):** o CLI global sumiu do PC; `binarioClaude()` agora acha também o Claude Code que
  vem dentro do app Claude (`%LOCALAPPDATA%\Claude-Data\...\claude-code\<versão mais nova>\...\claude.exe`), que muda de
  pasta a cada atualização do app. **Conta por operador:** tarefa criada no painel por quem tem pasta em
  `~/.claude-contas/<nome>` roda com `CLAUDE_CONFIG_DIR` dela (`comConta` em `claude.mjs`, chamado no `executar` do
  index). Conectar: `npm run conta-claude -- Antônio` com o Antônio junto (ele faz o /login com a conta dele). Pasta sem
  login = a tarefa falha com aviso, nunca cai na conta do Marcelo. O que o Farejador dispara sozinho (Mídia, agentes)
  segue na conta do Marcelo. `criado_por` vem do nome do operador no painel (não é à prova de fraude; entre sócios basta).
  O Farejador sobe pelo atalho de inicialização do Windows (`farejador/iniciar-oculto.vbs`).
- Modelo: Ajustes → Claude (`config.claude`). Investigação e chat fixos em `claude-opus-5-5` com esforço alto (`--effort high` para todo Opus, em `claude.mjs`; pedido do
  Marcelo, 27/09). **Leitura de WhatsApp e mensagem personalizada também em Opus 5.5 desde 29/09**, em modo `horus` com ferramentas
  só de leitura (Read, Grep, Glob: sem escrita, sem comando, sem CRM, pro texto do lead não virar ação) e com o conhecimento de
  prospecção dentro do pedido (`doutrinaConversa()` em `prompts.mjs`, lido do repositório a cada análise). A análise sai por
  `--json-schema` (`ESQ_ANALISE`), traz `momento` e `respostas_provaveis` (a tela usa estas no lugar do mapa da investigação) e
  reconhece o passo 2 mandado pelo celular (`reconciliarEnviosManuais`, similaridade ≥ 0,6), que sai das "Mensagens preparadas". Cada tarefa é um `claude -p` novo, sem memória de chat.
- **Chat por lead:** botão "Falar sobre este lead" na ficha abre o chat com a empresa anexada; o contexto
  leva a ficha, a última investigação e as mensagens do Disparos, e o chat grava no CRM quando pedido.
  `hd_preparar_disparo` substitui o rascunho anterior do mesmo passo.
- **Dois passos no Disparos (28/09/2026):** a investigação grava o passo 1 e os passos seguintes do
  briefing como rascunhos. A ficha (abas Geral e Briefing) mostra as mensagens do Disparos, e as da
  investigação só aparecem como "versão antiga" quando divergem. O passo 2 **não sai no lote** enquanto
  o passo 1 não foi enviado e o lead não respondeu (mensagem recebida depois do envio, ou "Respondeu"
  marcado). A trava existe no painel (`telas/disparos.js`) e no Farejador (`farejador/disparos.mjs`).
- **Variantes e agendamento (28 e 29/09/2026):** cada passo tem até três abordagens (`disparos.variante` A/B/C +
  `angulo`, migração `009_variantes.sql`); aprovar uma descarta as outras do mesmo passo. O passo 1 tem A (abertura
  em dois passos) e B (variação simples, uma mensagem só). **A tela Disparos (reorganizada em 10/10/2026, pedido do
  Marcelo) mostra tudo por dia:** "Responderam: mande agora" no topo (corpo pronto de lead que acabou de responder, com
  "Enviar agora"), **Agendadas** (linha larga: quem, objetivo e mensagem, contexto, dia e hora, "Tirar da agenda"), e
  dois painéis lado a lado no modelo das imagens dele: **Follow-ups programados** (follow-up e retomada) e **Prontas
  para sair** (aberturas, com os fatos verificados), cada linha com Aprovar e Rejeitar e o painel com Aprovar todas e
  Rejeitar todas. Aprovar com `sugerido_para` agenda pra essa hora; sem data, vai pra "Aprovadas sem horário". Depois,
  "De prontidão" (corpo do passo 2 esperando a resposta) e o histórico recolhido. **Desde 10/10 dá pra aprovar daqui
  também mensagem de lead com agente** (pedido do Marcelo); a Mesa segue sendo a tela da conversa e do raciocínio do
  agente, e as duas telas mexem na mesma linha com trava de status, então nada sai duas vezes. O Farejador manda quando `agendado_para` vence (o PC precisa estar ligado); o limite de 10 vale por
  dia de envio. **O passo 2 também fica na ficha (aba Geral) e na conversa do lead** (`telas/conversas.js`, "Mensagens
  preparadas"), e usar uma ali marca como enviada e descarta as outras. As mensagens moram só na aba Geral; o
  Briefing fica com a pesquisa. O Copiloto da Geral mostra a variação simples com "Assina Marcelo/Antônio".
- Link wa.me sem o nono dígito **não é erro** (Bioclin, 25/09); o número gravado nunca é alterado.
- **Triagem com o conhecimento da casa (22/10/2026, pedido do Marcelo):** `doutrinaTriagem()` em `prompts.mjs` põe no pedido
  o geral (sinais do negócio local, ideia central do catálogo) sempre, e o específico só dos nichos que existem na lista:
  caderno + lições + catálogo do especialista (régua dos especialistas) ou, para os outros, só a SEÇÃO do nicho no
  `02-nichos-amplos.md` (mapa `NICHOS_AMPLOS`; seção nova no catálogo = linha nova no mapa). Cada lead vai com o campo
  `nicho` marcado e a regra de não aplicar lição de um nicho em outro. Pedido de operador restrito vai sem nada de
  `_gestao/` (`contaRestrita()`). Lista só de pet shops: uns 11 mil caracteres (antes, 70 mil num teste misturado). A nota da triagem grava os sinais vistos e, de quem passa, as
  oportunidades como hipótese.

- **Encontrar clientes com a estrutura do MazyOS Scraper e a identidade do Hounder (09/11/2026, pedido do Marcelo):** página única, sem abas. Quem vai para a esteira sai da lista (`empresa_id` preenchido) e fica no filtro "Na esteira". `telas/encontrar-mapa.js` tem busca, mapa, "Suas buscas" (cada item é uma `lista`) e a lista aberta com triagem, funil, enriquecer e score. `telas/encontrar-planilha.js` é a única entrada de planilha. O CSS em `css/encontrar-mapa.css` usa prefixo `mz-` e as variáveis do Hounder. Ponto no mapa só aparece com latitude e longitude em `dados`. Scraper local: `npm run scraper` (`ferramentas/maps-local/`). Estudo em `_gestao/estudo-hounder-vs-mazyos-2026-11-09.md`.
- **Motor do Maps no botão Buscar (10/11/2026, pedido do Marcelo):** motor padrão "Google Maps" (job `buscar_maps`, `farejador/maps.mjs`), sem Claude; "Claude" continua como segunda opção (`pesquisar_clientes`). O motor mora em `ferramentas/maps-local/motor.mjs`, o mesmo do scraper local, e segue o método do MazyOS Scraper: só com o agente antigo do Chrome (`AGENTE`) o Google entrega número de avaliações e comentários. Uma busca por vez (as outras esperam), grava conforme acha via `adicionarItensLista` (que agora aceita `dados` e `origem`), confere se o site abre e guarda posição, horários, fotos e 5 comentários em `dados`. Migração 021: origem `maps` nas listas.
- **Proposta, prévia e CNPJ (10/11/2026):** botões Prévia e Proposta na ficha (`app/js/documentos.js`) e "Conferir CNPJ" na lista. Tarefas `gerar_proposta`, `gerar_previa` (Opus escreve o texto só com os fatos da ficha) e `conferir_cnpj` em `farejador/documentos.mjs`, que rodam os scripts da skill `prospecta-maps`. A prévia só sai para lead que respondeu (mensagem recebida ou "Respondeu" no Disparos). PDF em `Downloads\Propostas` e no bucket público `documentos` (caminho com uuid); prévia no projeto Vercel `horus-previas` (noindex, `.previas/`, fora do Git). CNPJ: mapa de ramos por nicho (`CNAES_POR_NICHO`), base da Minha Receita com espera no 429, páginas menores (1000, 200, 100) quando a grande é recusada como "busca muito custosa", e base parcial aceita e guardada com o ponto de parada (`<municipio>-<cnae>.parcial.json`; a próxima rodada continua dali em vez de baixar tudo de novo, 11/11); o selo diz só se o cadastro confere (sem corte por idade nem MEI).
- **Celular (11/11/2026, pedido do Marcelo: "quero poder usar ele pelo telefone"):** até 900 px aparece a barra de baixo
  (`.barra-mob`, montada em `desenharNav` com os contadores; desde 13/11: Início, Conversas, Agenda, Leads e Menu). Campos a 16 px (o
  iPhone dá zoom abaixo disso), botões pequenos com 38 px, janela sem foco automático em tela de toque (o teclado cobria
  tudo), ficha em tela cheia. **Trocar de tela fecha ficha, janelas e menus** (`fecharSobreposicoes` em `ui.js`, chamado no
  `navegar`): o Voltar do celular deixava a ficha por cima de todas as telas. Conversas mostra a lista OU a conversa, com
  seta de voltar. A lista do Encontrar vira cartões até 620 px e abre rolada até as empresas. `manifest.webmanifest`
  deixa instalar na tela inicial ("Adicionar à tela de início"), abrindo sem a barra do navegador. Teste: `node ferramentas/hound-dog/scripts/testar-celular.cjs`
  (390 px, conta QA, escritas interceptadas: mede estouro lateral, botões pequenos, campos que dão zoom e erros).

- **Menu em três grupos (13/11/2026, pedido do Marcelo: "a gente tá cheio de aba, cheio de coisa... dê uma organizada"):**
  Meu dia (Início, Conversas, Agenda), Prospectar na ordem do trabalho (Buscar, Leads, Envios; os quadradinhos 1, 2 e 3
  saíram em 14/11, "não gostei desses botões de 1, 2 e 3": o grupo usa ícone como os outros) e Clientes
  (Clientes, Instagram, Relatórios). Telas que fazem o mesmo trabalho dividem um lugar e ganham abas no alto
  (`#sub-telas`, fora do `#vista`, então as telas não mudaram): Buscar = Encontrar + Pesquisa de mercado, Envios =
  Disparos ("Para aprovar") + Mesa, Agenda = Calendário + Tarefas. Mapa em `LUGARES` e `GRUPOS` no `app.js`. **As rotas
  antigas continuam** (`#/mercado`, `#/tarefas`, `#/agentes?lead=`): notificação, `linkDoJob` e link salvo não quebram.
  Contador de Envios = lead sem agente com M1 ou follow-up para aprovar (passo 2 de prontidão não conta) + a Mesa. O
  Início abre com **"A sua vez"**: quem respondeu, mensagens para aprovar, quem chama na Mesa, reuniões e tarefas de hoje.
  **Contagem única (14/11):** todo número de Envios conta LEADS, com as mesmas funções em `sb.js` (`esperaAprovacao`,
  `agenteNaMesa`, `agenteChama`) no menu, no Início, no Disparos e na Mesa. A tela aberta manda o número exato com os ids
  (`hounder:contador` com `ids`), e Envios é a união dos dois conjuntos: lead com agente aparece no Disparos e na Mesa, mas
  conta uma vez. Antes a Mesa dizia 1 vazia (contava agente de lead perdido) e o Disparos dizia 4 com a aba em 3.
  **Botões repetidos fora (14/11):** o Início ficou só com "Buscar negócios" (planilha e pesquisa moram no Buscar), a
  tela Leads perdeu "Importar da lista" (era o mesmo "Enviar planilha" do Buscar), o Instagram perdeu "Abrir perfil" (o
  @ no subtítulo virou o link) e o texto do Disparos encolheu para uma linha. Também em 14/11 (ok do Marcelo): o cartão
  "O que postar / Gerar ideias" saiu do Instagram (o post da Horus é manual no chat desde 13/11; a tarefa
  `ideias_instagram` do Farejador continua existindo, só sem botão), e a tela Leads ficou com 3 atalhos de filtro (Todos,
  Precisa de atenção, Quentes). Alta prioridade, Regulados e Sem site moram no painel "Filtros"; quem tinha um deles
  salvo no navegador cai no mesmo recorte do painel (`VIROU_PAINEL` em `telas/esteira.js`).

- **Caixa do WhatsApp (15/11/2026, pedido do Marcelo: "Quero juntar os disparos com aba whatsapp e mesa de agentes. Num
  lugar só."; ele escolheu a "caixa única" no lugar de só três abas):** `app/js/telas/caixa.js`, rota `#/caixa`, item
  **WhatsApp** em "Meu dia" (o item Conversas e o grupo "Envios" saíram do menu; a barra do celular mostra WhatsApp).
  - Lista de leads em **Sua vez** (abertura ou follow-up para aprovar, lead que respondeu com o corpo pronto, lead que
    falou por último ou mensagem não lida nos últimos 7 dias, pedido ou recomendação do agente, envio que falhou),
    **Agendadas** e **Com o lead**. À direita, a conversa e a próxima mensagem no lugar onde ela entra (o balão tracejado
    da Mesa), com opções A/B/C, revisor ao vivo, fatos conferidos, Rejeitar, Refazer (só lead com agente), Agendar… e
    Aprovar. Do lado, o porquê do lead, a leitura do Claude, respostas prontas e o playbook; embaixo, a resposta livre.
  - **Aprovar:** corpo de quem respondeu e tem conversa sai na hora pela conversa (5 s pra desfazer, como na Mesa);
    abertura e follow-up vão pra próxima vaga (janela comercial, limite de 10 por dia, 4 a 7 min depois da última marcada
    no dia; `proximaVaga`). Toda escrita leva a trava `status = rascunho`, então a Caixa, a Fila e a Mesa nunca mandam a
    mesma mensagem duas vezes. Corpo de resposta com mais de 7 dias fica aprovável, mas sai da Sua vez.
  - **Abas do lugar WhatsApp:** Caixa, **Fila** (o antigo Disparos: lote, "Aprovar todas", aprovadas sem horário,
    histórico) e Mesa (diário, escritório, especialistas). A regra antiga "lead com agente se decide SÓ na Mesa" acabou:
    a Caixa decide também, com o mesmo efeito na memória e no diário do agente.
  - `#/conversas` e `#/conversas/<id>` redirecionam para `#/caixa?conv=<id>`; notificação de mensagem e de agente abre
    `#/caixa?lead=<id>`. `telas/conversas.js` continua no código só pelo `modalConexao` (conexão do WhatsApp).
  - **Contador único:** o número do WhatsApp no menu soma, uma vez por lead, Fila + Mesa + quem falou por último (7 dias)
    ou tem não lida (`idsConversa` no `app.js`); com a Caixa aberta, vale o número exato dela (`hounder:contador` rota
    `caixa`). Conferido em 15/11: menu 9, Caixa 9, Fila 9.
  - Teste: `scratchpad/pw/caixa.cjs` (QA, escritas interceptadas; 1440 e 390 px, sem estouro e sem erro).
  - **Reformulada em 16/11/2026 (Marcelo: "Quero que disparos e as mensagens fiquem em uma aba só"):** o lugar WhatsApp
    não tem mais abas; a Fila (lote e histórico, `#/disparos`) e a Mesa (`#/agentes`) ficam em botões no topo da Caixa.
    A lista é agrupada por categoria (`situacao` e `GRUPOS` em `caixa.js`), cada grupo abre e fecha e fica lembrado no
    navegador: Responderam (verde), Não saiu (vermelho), O agente chama, **Para disparar** (destaque laranja, a prévia
    da lista diz "Vai sair: ..."), **Follow-up** (violeta; o agendado fica mais claro), Agendadas (azul), Calados há dias
    (você falou por último há 3 dias ou mais, sem nada preparado), Esperando o lead e Outras conversas. Enviou, o lead
    muda de grupo sozinho e perde o destaque. O contador do menu conta os grupos com `acao`.
  - A conversa usa as cores do WhatsApp escuro e a mensagem pronta aparece como a bolha verde que vai chegar,
    tracejada até a aprovação, com "Prévia · sai hoje às 14:09 se você aprovar" embaixo.
  - **Material do lead** na coluna da direita (`blocoMaterial`), o que o painel da `/prospecta-maps` mostrava: nota e
    avaliações, site, Instagram, CNPJ, a tese e o "não usar na mensagem" da investigação (`pesquisas`), o roteiro de
    mensagens com a etapa de cada uma (copiar), a prévia e a proposta (atividades `tipo_doc`, botões de `documentos.js`).

- **Limpeza de 15/11/2026 (pedido do Marcelo: "Tire os clientes que deixamos de lado... Pode apagar. Veja se tem algo
  para aprender"):** 22 empresas apagadas de vez (19 em Perdido + Amparo, Leal e Sates na geladeira), com ficha, linha do
  tempo, conversa, mensagens e agente. Backup completo e resumo legível em `_gestao/hounder-apagados-2026-11-15/`
  (`tudo.json`, `resumo.md`); as lições novas foram para `_memoria/prospeccao/aprendizados.md` ("Limpeza de 15/11"). Os 7
  itens de lista ligados a eles ficaram `descartado` com o motivo (não voltam no Montar lote) e as 6 tarefas abertas foram
  canceladas. As pastas `clientes/<nome>/` continuam. **Lead apagado pode reaparecer numa busca nova do Maps:** conferir o
  `resumo.md` antes de abordar de novo.
- **Ficha numa página só (15/11/2026, Marcelo: "na aba Geral e briefing se repete mensagens... Quero que se concentrem em
  uma página só: na página Geral"):** a aba Briefing saiu. A Geral tem, em ordem: raio-x, próxima ação, **Mensagens** (uma
  vez, do Disparos; "Se responder assim" fechado dentro; atalhos "Abrir no WhatsApp" = Caixa e "Pedir ao Claude"), Para
  abordar, resumo, **Investigação** (`secaoInvestigacao`: botão Investigar, veredito, tese, caminho, leitura cruzada, o
  que vender, fontes...), dados. O Copiloto (mensagem de modelo) só aparece quando não há mensagem do Disparos nem da
  investigação. `abrirFicha(id, { aba: 'dossie' })` cai na Geral.
- **Ficha no celular rola inteira (15/11):** o cabeçalho (nome, estágio, botões, abas) ocupava a tela e ficava parado;
  até 900 px a `.gaveta.ficha` rola toda (`ui.css`, fim do arquivo). Conferido a 390 px: rolou 1.600 px com o dedo sobre
  o cabeçalho, sem estouro lateral.
- **Menu sem títulos e mascote do Claude (15/11):** os títulos "Meu dia", "Prospectar" e "Clientes" viraram uma linha fina
  (`.nav-sep`); `sparkClaude()` em `icones.js` desenha o mascote de pixel do Claude Code no lugar da estrela (toda tela
  trocou junto) e, pensando, ele dá pulinhos em vez de girar.
- **Tarefas de volta ao menu (15/11, "Retome a aba de tarefas que você tirou"):** item próprio em "Meu dia" (Início,
  WhatsApp, Tarefas, Agenda). A Agenda deixou de ter abas e conta só os compromissos do dia; as tarefas com prazo
  continuam aparecendo no calendário.

- **Mensagens combinadas (16/11/2026, noite; Marcelo: "dentro do próprio funil, tenha a mensagem que devemos enviar
  antes de avançar para o próximo passo... botão verde... Poder editar também... Funil, ficha do Hounder e informações
  do repositório sempre sincronizadas"):** migração 025, tabela `mensagens_combinadas` (empresa, `funil_id` + `cartao`,
  rótulo, texto, versão, status rascunho/enviada/substituida/descartada, nota, `atividade_id` de onde veio).
  - É o único lugar do texto. O cartão do Funil (`funis.js`), a aba **Mensagens** da ficha (`ficha.js`) e o
    `MENSAGENS.md` da pasta do cliente (`lib/mensagens-repo.mjs`) leem daqui. O cartão não guarda mais `mensagens`; o
    MCP recusa (`hd_salvar_funil`) e manda usar `hd_salvar_mensagem`. `hd_mensagens` lista.
  - Envio, edição e descarte num módulo só, `app/js/mensagens.js`. O botão verde abre o texto exato (ainda editável, e o
    que mudar ali grava), avisa fora das 8h às 20h e põe na fila do Farejador; sem conversa sincronizada, abre o
    WhatsApp e pergunta se mandou. Mandou a última pendente de um cartão de mensagem: o cartão vira Feito (verde).
  - No cartão: balão com a próxima pendente ("1 de 2"), botão verde só quando o cartão está na sua vez ("Sai quando
    chegar a vez" nos outros); de longe ficam só os botões. Substituída some do cartão e fica em "Versões antigas".
  - Repositório: o Farejador regrava o `MENSAGENS.md` de minuto em minuto (`rotinaMensagensRepo` em
    `farejador/index.mjs`; entra na próxima vez que ele ligar). Na mão: `npm run mensagens`. O arquivo é gerado:
    não se edita.
  - Migração dos textos que moravam nos cartões: `scripts/migrar-mensagens-funis.mjs` (rodou em 16/11; corrigiu a
    Débora contra o WhatsApp sincronizado: a v4 do pedido das fotos, que o cartão dizia "enviada em 13/11", nunca saiu).
  - Teste: `scratchpad/scripts/h-msgs.cjs` (QA, escritas interceptadas, 19 checagens no Funil e na ficha).
- **Painel do cliente (16/11/2026, noite; Marcelo mudou de ideia: "Eu gostaria que a gente fizesse para a Débora... não
  precisa ser tão complexo"):** aba Clientes › Painel (`#/painel?empresa=`, `app/js/telas/painel.js`) e botão "Painel" no
  cartão do cliente. Os números do negócio do cliente moram aqui, nunca no Mapa.
  - **Contador do site, nosso** (migração 024): tabela `sites` (chave pública por site → empresa) e `site_eventos`
    (visita, whatsapp, instagram, telefone, email, google, formulario; página, origem só na primeira página da visita,
    celular ou computador). Sem cookie e sem dado pessoal: não grava IP nem navegador. O site chama a função
    `site_evento()` com a chave publicável (a única porta do anônimo; ignora site falso e tipo fora da lista, para acima
    de 600 eventos por minuto). O anônimo não lê nenhuma tabela (testado em 16/11).
  - O script do site é `clientes/_prototipos/debora-reis/site/assets/medida.js`, ligado só no domínio pelo
    `publicar-dominio.cjs`. Não conta fora do domínio, em navegador automático (Playwright) nem no navegador de quem abriu o
    site pelo botão "Abrir o site sem contar" do Painel (o endereço leva `#n`, que o script grava e apaga da barra na
    hora; nada aparece na URL). Concluído no Funil fica verde (cartão e linha entre dois feitos), pedido de 16/11. Cliente novo: cadastrar a linha em `sites`, copiar o script trocando domínio e chave.
  - **Anotados** (`cliente_medidas`: métrica, valor, data, fonte): Google, Instagram e o que o cliente conta todo dia 10
    (contatos, contatos pelo site, propostas, fechados, valor fechado pelo site e os 10%). Catálogo `METRICAS` em
    `painel.js`. Clicar no número do histórico apaga. O que não tem número aparece "não medido".
  - Teste: `scratchpad/scripts/h-painel.cjs` (QA, escritas interceptadas; 1440 e 390, 14 checagens) e
    `t-medida.cjs` (o contador simulando o domínio, chamadas interceptadas).
- **Funis no Hounder (16/11/2026, pedido do Marcelo: "pode aplicar imediatamente e já levantar no Hounder"):** lugar
  **Funis** no grupo Clientes, abas **Mapas** (`telas/funis.js`, rota `#/funis`, `?mapa=` ou `?empresa=`) e
  **Automações** (`telas/automacoes.js`). Um mapa = uma linha da tabela `funis` (migração 023: cartões, ligações e
  faixas em jsonb; vazio em `empresa_id` = mapa da Horus). O Drawflow (`app/vendor/`, MIT) só desenha.
  - **Cartão vivo:** `tarefas_ids` (atraso e "tarefa feita" lidos do banco), `auto` (chave do catálogo
    `app/js/automacoes.js`: Ligada, Desligada, Você aperta, Parada, Rodando agora, lidos de config, `social_rotinas`,
    `farejador_status` e `jobs`), `estagio` (leads de agora), `vivo: 'aprovar'`, `ativo` ("No ar"), `canal` (ícone:
    marcas do Simple Icons em `app/js/marcas.js`, CC0; o Claude é o mascote). Oferta de venda tem duas saídas
    (`[de, para, 2]` = "não comprou"); oferta "outro" tem uma.
  - **Regras:** número do negócio do cliente (site, tráfego) não mora no mapa, vai pro painel de cada cliente (tarefa
    própria, quando a operação da Débora começar). Automação nova nasce como cartão "Quando... Então..." com estado
    "falta" e só ganha `auto` quando existir no Farejador. Enviar do cartão mostra o texto exato e só manda depois do
    ok, pelo caminho da Caixa. A tecla Delete do desenhista é desligada: cartão só sai pela gaveta, em dois cliques.
  - **Pelo chat:** `hd_funis` (lista ou abre um mapa) e `hd_salvar_funil` (cria ou muda: `cartoes_mudar`,
    `cartoes_tirar`, `ligar`, `desligar`); a tela aberta acompanha pelo tempo real. Mapas semeados por
    `scripts/semear-funis.mjs` (a partir do protótipo). Estudo, decisões e o que vem: `PLANO-FUNIS.md` (seções 7 e 8).
  - O protótipo da Vercel (`prototipos/funis/`, protegido, nunca com `--prod`) ficou como referência. A proposta de
    15/11 (`PROPOSTA-FLUXO.md`, aba "Fluxo" em Leads) ficou superada.

## Time de agentes de prospecção (Fase 1 no ar desde 29/09/2026)

Desenho e decisões em `PLANO-AGENTES.md` (nesta pasta): agente = lead com memória + ciclo por acontecimento
+ estrategista/redator/crítico + toda saída aprovada pelo Marcelo. Decisões dele: fala como "Marcelo" (Hórus só
na oferta, nunca se passar por cliente), pode investigar sozinho (freio: 1 por semana por lead), **até 10 ativos**.
- Código: `lib/agentes.mjs` (designar, pedir ciclo, nota), `farejador/agente.mjs` (o ciclo, tarefa `agente_ciclo`),
  prompts `REGRAS_AGENTE`, `promptAgente`, `promptCritico`, `promptReescrita` em `prompts.mjs`, migração 011.
- Lead com agente ativo: a resposta dele dispara o ciclo do agente no lugar do `analisar_conversa`; a fila nunca
  roda dois ciclos do mesmo lead juntos (`pegarJob` em index.mjs).
- Informação nova de lead com agente vai também pra memória dele (`hd_agente_nota`); pedido do Marcelo
  ("outra opção", "responde isso") vira `hd_agente_pedir`. CLI: `node scripts/agente.mjs`.
- **Follow-up programado (30/09):** `farejador/followup.mjs` (a cada 10 min) acha o lead que sumiu há 3 dias e faz o
  agente preparar UM follow-up com data do 4º dia (`disparos.sugerido_para`, tela Disparos › "Follow-ups programados");
  avisa o Marcelo quando o lead falou por último há 3h sem resposta; acorda o agente na data que ele marcou. Migração 012.
  Detalhe no `PLANO-AGENTES.md`.
- **Claude automático DESLIGADO (05/10/2026, Marcelo: "análises de conversa e lead só quando eu pedir"):** um loop do
  follow-up comeu o limite da assinatura (72 ciclos Opus em 3 dias). Chave `config.claude.automatico` (falta ou `false` =
  desligado, `claudeAutomatico()` em `followup.mjs`): resposta de lead não dispara ciclo nem análise, data vencida e
  silêncio de 3 dias não acordam o agente. Seguem os avisos no WhatsApp (sem Claude) e todo botão do painel.
  `config.whatsapp.auto_analisar = 'nunca'`. Crítico do agente roda no Sonnet; agente e reescrita no Opus com esforço médio.
- **Mesa de agentes (Fase 2, 30/09):** `app/js/telas/agentes.js`, rota `#/agentes`. Cartão por lead com a conversa, a
  proposta e "Aprovar e enviar" (resposta sai na hora pela conversa; primeira mensagem e follow-up vão pra fila do
  Disparos com janela e limite). Detalhe no `PLANO-AGENTES.md`. Botão "Agente" na ficha.
- **Especialistas por segmento e teste casa × curiosidade (Fases 3 e 4, 30/09):** Clara (clínicas), Lia (eventos), Rafa
  (oficinas), migração 014. O agente lê o caderno do nicho (`_memoria/prospeccao/segmentos/`) e as lições válidas; pode
  propor lição nova (o Marcelo aceita no caderno, na Mesa). A abertura segue o formato com menos envios. Escritório em
  pixel art no topo da Mesa (`app/js/pixel.js`). Mapa completo em "Como tudo se conecta", no `PLANO-AGENTES.md`.
- **Escritório com arte do ChatGPT (01/10):** palco manhã/tarde/noite e uma folha de 6 poses por especialista em
  `app/assets/escritorio/`; o código recorta, encaixa atrás dos monitores e anima. Especialista novo: `scripts/escritorio/LEIAME.md`.
  A cena conta sem palavras: pilha de pastas = leads de cada um, quadro da parede = placar do dia, Farejador desligado = escritório apagado.
  A página da Mesa: faixa "sua vez" no topo, a cena, Os leads (lista + painel), O time (cartões + resumo), Diário e lições.
- **Mesa como central de comando (01/10, revisão de UX do Marcelo):**
  - **Arquitetura:** lead com agente se decide SÓ na Mesa (aprovar, agendar, reagendar, cancelar envio, responder,
    decidir parar). Disparos é a fila de envio: primeira mensagem de lead sem agente e o histórico; o cartão de lead com
    agente lá só mostra e leva pra Mesa (`cartaoNaMesa`). Nunca dois botões de aprovar pra mesma mensagem.
  - **Links internos:** `#/agentes?lead=ID`, `?esp=clinicas`, `?filtro=voce|agendadas`. Toda notificação e tarefa tem
    destino (`linkDoJob` em `app/js/central.js`); notificação fica guardada no navegador.
  - **Central de tarefas** (ampulheta no topo, `central.js`): em andamento com progresso real, fila, últimas 24 h,
    cancelar e tentar de novo. `criarJob` avisa a central na hora.
  - **Desistência controlada** (`app/js/saude.js`, migração 015): a régua (respondendo, em acompanhamento, sem resposta,
    baixa chance, desinteressado) vai pra tela e pro pedido do agente. "encerrar" do agente virou RECOMENDAÇÃO
    (`agentes.recomendacao`); o lead fica em "Decidir" até o Marcelo aprovar (geladeira com data, perdido) ou mandar continuar.
  - **Balão do especialista** abre as demandas dele (o que aconteceu, por que chama, botão de resolver); abas por especialista.
  - **Escritório:** mapa da Bahia na tela da parede (leads por cidade, `CIDADES` em pixel.js), camadas fixas + rAF ~24 fps.
- **Perdido sai da Mesa e não volta (05/10, Marcelo):** lead com agente em perdido/ganho (fase do agente OU estágio
  da ficha) ou encerrado fora da geladeira some da Mesa (filtro no carregamento de `telas/agentes.js`); geladeira e
  pausado seguem em "Parados", com o selo "Geladeira". **Desde 15/11/2026 (migração 022, gatilho
  `hd_perdido_fecha_tudo`) mover a ficha pra Perdido fecha tudo:** cancela os rascunhos e encerra o agente, por qualquer
  caminho (painel, MCP, Farejador). Agendada não é tocada. O `followup.mjs` continua sem acordar agente de ficha perdida ou ganha. Origem: Land Car e Autobahn, que iam voltar
  em 10/11 e 23/11 depois de perdidos. Geladeira com data só pra quem demonstrou interesse; quem nunca reagiu
  vai pra perdido e só reabre com fato novo (anúncio, inauguração, vaga), nunca por data.
- **Revisão sem sair do aviso (02/10, pedido do Marcelo):** tudo que espera o Marcelo (aprovar, responder, decidir) abre
  na **gaveta de revisão** (`abrirRevisao` em `telas/agentes.js`), vinda do sino (`&revisar=1`), do balão do especialista,
  dos cartões, do diário e da faixa "sua vez". Um componente só (`revisao(a, g, modo)`) serve a gaveta, o painel do lead
  e o balão do especialista (modo `pop`: editar, aprovar, agendar, rejeitar e refazer dentro do próprio balão).
  No painel: conversa à esquerda, mensagem proposta à direita no alto, contexto embaixo dela (pedido do Marcelo, 02/10).
  - A mensagem aparece como a PRÓXIMA fala da conversa: linha "entra aqui", balão tracejado com o rosto de quem escreveu
    e "ainda não saiu". Editar é no próprio balão (clique, `E`), com "editada por você" e "desfazer edição".
  - Ações num rodapé fixo: Rejeitar e Refazer (o motivo é pedido ali, com "vale pro nicho"), Agendar, Aprovar.
    Aprovar e enviar na hora dá 5 s pra desfazer; aprovar pra fila mostra "Desfazer" no aviso (falha honesta se o
    Farejador já pegou). Depois de decidir, a gaveta passa pro próximo; setas/J/K navegam, Esc fecha.
  - **Uma cor por estado:** laranja = sua vez (aprovar/responder/decidir: muda verbo e ícone, não a cor), azul = pensando,
    violeta = agendada, verde = enviada, cinza = com o lead. Verde nunca significa "precisa de você".
- **Enriquecer lista (01/10):** só completa dados de itens da lista (não cria cliente). `lista_itens.enriquecido_em`
  (migração 016) marca quem já foi; o "top 10" pula esses; a lista mostra faixa de andamento/pronto, filtro "Enriquecidos"
  e a oportunidade de cada um.

## Revisor e aprendizado da prospecção (29/09/2026)

Veio do benchmarking de repositórios de cold outreach (`_memoria/prospeccao/91-o-que-veio-do-benchmark.md`).

- **`app/js/revisor.js`** (compartilhado painel/Node, como o `score.js`): `revisar(texto, {passo, empresa, lote})`
  devolve vetos e avisos (travessão, emoji, parêntese, preço, promessa, tamanho, jargão, lista de três, uma pergunta
  só, esqueleto repetido no lote...). Roda ao vivo na tela Disparos, no `hd_preparar_disparo` (veto recusa) e na
  investigação (grava em `disparos.revisao`, não barra). `regrasParaPrompt()` leva as mesmas regras pro Claude.
- **Resposta automática não é resposta:** `pareceAutoResposta` / `AUTO_RESPOSTA_SQL` (saudação do WhatsApp Business).
  A trava do passo 2 (painel e `farejador/disparos.mjs`) ignora essas mensagens.
- **Janela de envio:** o Farejador só manda seg a sex 8h30 às 18h e sábado 9h às 12h (Bahia). Fora disso empurra o
  lote inteiro pra próxima abertura e avisa o Marcelo. O painel recusa agendar fora da janela. Constante `JANELA`
  nos dois arquivos.
- **Migração 010:** `disparos.texto_original` (gatilho guarda o texto do Claude na primeira edição) e `disparos.revisao`.
- **Variação no lote:** a investigação recebe as mensagens dos últimos 14 dias de outros leads e não pode repetir o esqueleto.
- **`node scripts/placar.mjs` (08/10/2026):** placar das abordagens de prospecção: contatos, respostas, reuniões
  marcadas e feitas, clientes, por etiqueta `abordagem:<id>` da ficha. Plano em `_memoria/prospeccao/40-testes.md`.
- **`scripts/conversa-auto/` (09/10/2026):** `enviar.mjs` manda balões pela fila do Farejador (mesmo caminho do botão
  Enviar) e `vigiar.mjs` acorda o Claude quando o lead escreve (uma consulta por minuto ao banco, sem gastar token).
  Só por pedido do Marcelo, só no lead nomeado (exceção registrada no `CLAUDE.md` da raiz).
- **Resposta automática por gatilho (05/11/2026, pedido do Marcelo: "sem loop gastando token"):** `farejador/resposta-auto.mjs`.
  Ficha com a etiqueta `auto:responder` + roteiro em `clientes/_leads/<slug do nome>/roteiro-auto.md`. A mensagem chegando
  no WhatsApp cria o job `responder_auto` (60 s de folga); Sonnet sem ferramentas, com a pesquisa de 09/10, a fala humana e
  o roteiro no pedido. Só sai sozinha se passar nas travas do código (caso do roteiro, revisor, 60 palavras, 7h a 21h, 5
  por dia, ninguém respondeu antes, corpo igual ao aprovado); senão vai como sugestão pro WhatsApp do Marcelo. Desligar =
  tirar a etiqueta. Primeiro lead: Clínica Michele Oliveira.
- **A pesquisa de 09/10 nos pedidos (12/11/2026, dúvida do Marcelo: "o botão do Hounder leva em consideração a regra que
  a gente definiu no chat?"):** cada pedido lê os arquivos da casa na hora, mas até 12/11 só a resposta automática lia
  `_memoria/prospeccao/15-o-que-deu-certo.md`, que vem acima da doutrina antiga desde 03/11. A investigação, o agente, a
  análise de conversa, a mensagem personalizada, o crítico, a checagem das respostas e a reescrita escreviam pela
  doutrina antiga (a regra 13, "não diga IA na abertura", só existe nesse arquivo). Agora `pesquisa()` em `prompts.mjs`
  põe o arquivo no topo de cada um: uns 4.500 caracteres a mais por pedido (medido antes e depois com
  `doutrinaConversa`, `promptCritico`, `promptRespostas`, `promptReescrita` e `promptInvestigacao`). Vale depois de
  reiniciar o Farejador. **Regra que nasce no chat só chega ao Hounder se for gravada no arquivo que o pedido lê**
  (`_memoria/prospeccao/` ou `_memoria/conteudo/`); a memória automática do Claude e o molde visual em código não entram.
- **Lote do Fischer e janela do chat (13/11/2026, pedido do Marcelo):** na lista da busca, "Montar lote" abre o filtro que
  ele escolhe antes (nota mínima, avaliações no mínimo e no máximo, site, horário no Google, MEI e idade do CNPJ quando
  conferido, celular, o que vender: perfil no Google, site ou o gancho mais forte, e quantas no lote). A conta de quantas
  sobram é feita na tela, sem Claude; vão para o Claude no máximo 3 vezes o tamanho do lote, por score. Tarefa
  `montar_lote` (`farejador/lote.mjs`, `promptLote`): as escolhidas vão pro Novo com as etiquetas `lote-fischer`,
  `lote:<data>` e `abordagem:fischer`, a M1 vira rascunho no Disparos e o FU1 e o FU2 ficam na ficha como "Rascunho". O
  CNPJ das que sobram do filtro é conferido dentro do lote, antes do Claude (MEI, empresa nova e reprovado saem).
  **Botões da lista simplificados (13/11, "achando algumas coisas meio redundantes"):** na frente fica só o "Montar lote";
  o menu tem copiar telefones, baixar planilha, "Só conferir o CNPJ", repontuar, renomear e apagar. "Fazer a triagem" e
  "Enriquecer" aparecem só em lista de planilha (`spark`, `planilha`, `network`, `manual`), que é para o que nasceram.
  **Busca "Sem Google" (13/11, "o google maps escapa quem não tem google meu negócio"):** terceiro motor da busca, tarefa
  `buscar_sem_google` (`pesquisarClientes` + `promptSemGoogle`): o Claude acha fora do Maps (Instagram, catálogos) e
  confere no navegador, um por um, que não há perfil; salva só esses, com `gmb_status: ausente`. Usa a fila do navegador.
  CAPTCHA ou login do Google param a conferência (nunca contornar). No "Montar lote" dessa lista o filtro nasce sem nota
  e sem avaliações e com o foco no perfil do Google, e o `promptLote` reconfere a ausência antes de escrever a M1. **Janela do chat:** `rodarNaJanela` em `claude.mjs` abre uma janela do
  PowerShell com o Claude Code em chat (Opus, esforço alto, `acceptEdits`, só o navegador do Farejador como MCP extra e
  sem o MCP do Hounder), com o pedido em `.janelas/<job>/pedido.md`; a janela grava o JSON em `resultado.json` e o
  Farejador grava no banco com o código de sempre. Só para o dono, no PC (o painel manda `janela: true` com mouse e tela
  larga); operador e celular rodam escondidos. Testado em 13/11: abriu, gravou e voltou em 32 s. A investigação usa o
  mesmo caminho: a Esteira tem "Investigar" com os leads em conversa para marcar vários (cada um na sua conversa, um
  depois do outro), e o Novo ficou embaixo como o jeito antigo.
- **`node scripts/aprender.mjs [dias]`:** edições do Marcelo, variante escolhida, respostas humanas e o que o revisor
  mais acusou. A leitura vira linha em `_memoria/prospeccao/aprendizados.md`.

## Tarefas (27/09/2026)

Pedido do Marcelo: executar o plano de negócio (`_gestao/plano-de-negocio.md`) e as pendências gerais da
casa num lugar só. Tabela `tarefas` (`supabase/007_tarefas.sql`), tela `app/js/telas/tarefas.js` (segunda
do menu; visões Agora, Por marco, Feitas), cartão "Tarefas de hoje" no Início, badge com atrasadas + hoje.
MCP: `hd_tarefas` (lista, padrão = abertas, com `atrasada` e `bloqueada`) e `hd_salvar_tarefa` (cria,
edita, conclui). O `hd_resumo` traz `tarefas_7_dias`. O resumo das 8h do Farejador abre com as atrasadas
e as do dia (`rotinaBriefing` em `farejador/index.mjs`).

- Campos: prazo (data, sem hora, fuso da Bahia), prioridade, status (a_fazer, fazendo, travada, feita,
  cancelada), responsável em texto (Marcelo, Antônio; o Antônio não é operador, o Marcelo marca por ele),
  área, marco (m1 90 dias até 26/12/2026, m2, m3, m4), objetivo do plano (O1 a O7), `depende_de` (ids),
  empresa opcional (concluir tarefa com empresa grava na linha do tempo), `pronto_quando`.
- `concluida_em` é preenchido pelo gatilho do banco; não mandar pelo cliente.
- **Tarefa privada e o Antônio (21/10/2026, migração 018):** o Antônio é operador e **não pode saber que existe um
  teste de 90 dias** (pedido do Marcelo). Tudo do acompanhamento dele é `privada = true` (só o dono vê; trava no banco,
  conferida simulando um operador). O que ele vê se escreve neutro ("meta comercial", nunca "teste"). Pedido de operador
  no painel roda **restrito**: só na conta Claude dele, MCP sem tarefa privada (`HD_SO_PUBLICO`,
  `mcp-farejador-restrito.json`) e `Read` negado em `_gestao/`. Conferir com `node scripts/testar-restrito.mjs`.
- **Prazo só em dia útil (21/10/2026):** o `hd_salvar_tarefa` recusa sábado e domingo. Origem: na revisão de 21/10 o
  Claude marcou contador, CNPJ e conta PJ em sábados. Script em lote que escreve direto na tabela confere o dia também.
- **Projeto (21/10/2026, migração 017):** `tarefas.projeto` agrupa tarefas do mesmo fim (Tráfego, Icarus, Empresa, Teste do
  Antônio, Social Media, Prospecção, Presença Google, CRM + WhatsApp, Ofertas e preço, Cases e prova). Não substitui o
  objetivo do plano (O1 a O7). Tela: visão "Por projeto" com barra de progresso e filtro; MCP: `projeto` no `hd_tarefas`
  e no `hd_salvar_tarefa`.
- Agenda continua sendo compromisso com hora. Tarefa não tem hora. **Desde 11/11/2026 a tela Agenda mostra também as
  tarefas com prazo** (rosa, no dia do prazo, sem hora; vermelha se atrasada, riscada se feita, "↻" se repete; clicar abre
  a tarefa). Pedido do Marcelo: "não vi nada no calendário", porque as tarefas recorrentes estavam só na tela Tarefas.
- **Tarefa que se repete (10/11/2026, migração 020, pedido do Marcelo):** `repetir_cada` + `repetir_unidade` (dia,
  semana, mes). Marcou feita (painel, MCP ou Farejador), o gatilho `hd_repetir` cria a próxima aberta, com o prazo contado
  do prazo anterior (mantém "todo dia 10"), pulando para depois de hoje e de sábado/domingo para segunda (`hd_proxima_data`).
  Desmarcou: a cópia aberta some. `repetiu_de` liga as duas. Teste: `node scripts/testar-repetir.mjs` (cria e apaga).
  Toda data dita pelo Claude numa conversa vira tarefa aqui (regra da raiz, 10/11).

## 📣 Mídia, o agente de social media (27/09/2026)

Tela Instagram ganhou as abas Semana, Agenda, Agora, Caixa e Aprendizados (`app/js/telas/midia.js`).
O Farejador chama `farejador/midia.mjs` a cada minuto (agenda em `social_rotinas`, migração `008_midia.sql`);
as tarefas `midia_semana`, `midia_ajuste` e `midia_triagem` estão em `tarefas.mjs`. Com `config.midia.ativo`,
a coleta antiga do Instagram (leitura pública) fica parada e o botão "Atualizar agora" coleta pela API oficial.
O motor e o porquê moram em `ferramentas/social/` (ARQUITETURA.md §7). **Nunca rodar `npm run migrar` inteiro
sem conferir a 002** (tem o @ antigo como padrão); aplicar só a migração nova.

**🎨 Estúdio e tela cheia (21/10/2026, pedido do Marcelo para o Antônio cuidar do Instagram):**
- `app/js/estudio.js`: editor de carrossel em canvas 1080 × 1440 (texto com `*destaque*`, formas, linha/seta, imagem do
  computador, colar ou arrastar; camadas, ímã, desfazer, modelos com a identidade da Horus, avisos do piso de 24 px).
  O mesmo desenho serve à tela e ao JPG. Salvar sobe os slides em `midia/horus/estudio/<post>/` (regras da migração 017:
  operador só escreve embaixo de `horus/estudio/`) e grava o post em `social_posts` com `status = 'aguardando'` e o
  documento em `conteudo.estudio`. Post do Mídia aberto no Estúdio entra com cada slide como imagem travada no fundo.
  Post editado no Estúdio não aceita "Pedir ajuste" do Mídia (refazer apagaria a edição; `midiaAjuste` recusa).
- `app/js/visor.js`: tela cheia com zoom (clique, roda, pinça), setas e miniaturas. Usa `slides[].url_publica`.
- Desde 21/10 o `montarPost` já sobe os slides do rascunho (`midia/horus/rascunho/...`) e grava `url_publica`; o
  `rotinaPublicar` usa a URL quando o slide não tem `arquivo` (slide do Estúdio). **Mudança no Farejador só vale depois de
  reiniciá-lo.** Teste local do painel: `node scripts/servir-painel.mjs` (porta 5179).

**Mídia com o conhecimento da casa e imagem do ChatGPT (21/10/2026, pedido do Marcelo):**
- `doutrinaMidia()` em `farejador/midia.mjs` lê na hora e põe DENTRO do pedido: padrão da casa (topo da skill /carrossel),
  essência (07/10), perfil, antipadrões, checklist, formatos, legibilidade, as referências da skill, perfis e estudos de
  perfil, integridade; a sessão da semana recebe também a pauta aprovada mais recente (`marketing/conteudo/midia/pautas/`).
  A versão curta (núcleo) vai nas rodadas de correção e no revisor 🎨 Criação. Pauta acabou = nenhum post, aviso com ideias.
- Séries novas em `ferramentas/social/lib/carrossel-v2.mjs` (`serie: tweet | escuro`), copiadas dos posts que o Marcelo
  aprovou: capa sempre com imagem, metade do miolo com prova visual (imagem, antes/depois, conversa de WhatsApp, busca),
  aperto automático quando o texto não cabe. O molde antigo (`layout`) segue só para ajustar post antigo; ajuste que pede
  imagem ou outra estrutura converte o post para a série nova. Imagem que não muda guarda o `arquivo` e não se gera de novo.
- Imagem: `farejador/imagens.mjs` roda o Claude em modo `chrome` (`--chrome`, isolado) no Chrome do Marcelo, conversa
  normal do ChatGPT (a temporária não gera imagem), baixa em `E:\Users\hagge\Downloads` e move pra `<post>/img/`. Sonnet,
  uns 2 min por imagem, até 4 por post.
- Chrome fora: a tarefa volta pra fila a cada 15 min (`retomarEm` no erro, tratado em `index.mjs`), um aviso no WhatsApp,
  e retoma de onde parou (plano e posts feitos ficam em `jobs.saida`). Depois de 4 dias, desiste com erro.
- Primeira sessão real em 26/10/2026 (PC ligado às 12h37): 23 min, 9 imagens, 3 posts nas séries novas, Criação revisou.
  Corrigido em 28/10: `\n` no texto vira quebra de linha (CSS `pre-line`), render novo apaga os slides do anterior, e
  imagem que ficou na pasta do título antigo (título mudou na correção) é copiada pra pasta do post (`trazerImagens`).
- **28/10:** a direção de arte de 23/10 veio do worktree `swordtail` pra `main` (pedido do Marcelo: "traz tudo") e entra
  na `doutrinaMidia()`. Em 28/10 o Marcelo reprovou os 3 posts de 26/10 e a regra virou "duas aprovações antes de
  qualquer slide" (temas da semana, depois o esboço de cada post; `/carrossel`, topo). A rotina `semana` (que
  monta slides direto) foi **desligada** em 28/10.

**🔎 Pesquisa e pauta da semana (28/10/2026, pedido do Marcelo: "ao invés de deixarmos agendado os carrosséis, deixar
agendado a pesquisa, planejamento e estudo de ideias", como o Sherlock do opensquad):**
- Rotina `pauta` (quinta 8h) → tarefa `midia_pauta` (`midiaPauta` em `farejador/midia.mjs`). Pesquisa a semana seguinte.
  **Desligada em 13/11/2026** (Marcelo quis o post manual): a pesquisa virou a skill `/pauta` no chat. O código fica.
  **Não monta post, não gera imagem, não precisa do Chrome.**
- Radar pelo código (o Claude do Farejador não roda Bash, por isso a pesquisa da pauta nunca tinha rodado de verdade):
  `ferramentas/social/bin/referencias.mjs` lê os 12 posts recentes de cada perfil de `config.midia.radar_perfis` (padrão
  no código: brun0gpt, aprendeconvalerio, brunofragaoficial, barretobru, eugersonrodrigues, ideiasquepagam25) e baixa
  o carrossel mais forte de cada um em `marketing/conteudo/midia/pautas/<segunda>-radar/` (folha.jpg). Para depois de
  duas grades vazias seguidas (o Instagram corta o acesso sem login). Playwright sem login; nunca curte nem segue.
- Depois o Opus (Read, WebSearch, WebFetch) abre as folhas, faz no mínimo 4 buscas (notícia, estudo brasileiro,
  ferramenta grátis, data do comércio), dá a nota do opensquad e entrega 5 a 7 ideias, 3 recomendadas, cada uma com
  capa de até 10 palavras, cena de abertura, prova visual, carrossel de referência e fonte.
- Saída: `marketing/conteudo/midia/pautas/<segunda>.md` com "ESPERANDO APROVAÇÃO" no título (nunca sobrescreve:
  vira `-v2`), tarefa "Aprovar os temas do Instagram da semana de DD/MM" (prazo: a sexta antes), aviso no WhatsApp.
  `pautaAprovada()` ignora arquivo que ainda diz "ESPERANDO APROVAÇÃO".
- **As duas aprovações no painel (03/11/2026, pedido do Marcelo: "não dá pra eu abrir uma sessão toda semana"):** a pauta também
  grava cada ideia em `social_posts` com status `tema` (migração `019_pauta_e_esboco.sql`: status novos `tema` e `esboco`). Em
  Instagram › Semana o Marcelo aprova o tema (job `midia_esboco`, `midiaEsboco`: Opus abre a fonte, escreve o esboço no padrão
  `ESQ_ESBOCO` = post v2 + referência, o que muda, riscos e pendências, grava `esboco.md` e `post.json` na pasta do post e põe o
  status `esboco`). Depois aprova o esboço (job `midia_montar`, `midiaMontar`: Chrome, imagens no ChatGPT, slides, 🎨 Criação,
  status `aguardando`). Pedir ajuste no esboço refaz só o esboço. Nada sai sem o ok dele, e nenhuma etapa precisa de sessão do
  Claude Code aberta; só do Farejador ligado e do Chrome aberto e logado no ChatGPT (sem Chrome o job espera e avisa no WhatsApp).
  A série `tweet` ganhou o **par de cartões** (`imagem` + `conversa` no mesmo slide, `exemplo: true` põe a etiqueta; até 6
  imagens por post). Limites: print real de tela e diagrama em código (calendário) ainda não existem na série automática;
  tema que depende deles fica melhor numa sessão do Claude Code. Aprovar post cujo horário já passou pergunta o novo horário
  (evita publicar na hora). Job de montagem pode ser agendado: `jobs.retomar_em` (usado no "5 chatices", 04/11 às 9h05).
- A rotina `semana` segue desligada; o motor de montar slides direto (`midiaSemana`) fica só como código legado.

**Estado das rotinas (18/10/2026, Marcelo):** só `semana` (planejamento semanal de posts, segunda 8h), `publicar` e `token`
ficam ligadas em `social_rotinas`. `caixa` (comentários e DMs) e `triagem` estão desligadas por gastar token e engavetadas;
sem a caixa, DM nova não avisa no WhatsApp. `metricas` também desligada (05/10). Religar = `ativo = true` na linha.
**Conferido em 28/10/2026:** `caixa` está LIGADA de novo (quem religou não ficou registrado); `triagem` e `metricas` seguem desligadas.
**28/10/2026 (Marcelo):** `semana` desligada; `pauta` (quinta 8h, pesquisa e pauta) ligada no lugar.
**13/11/2026 (Marcelo):** `pauta` desligada; o post da Horus é manual (`/pauta` → `/carrossel` → molde V4). Ligadas em 17/11: `publicar`, `token`, `caixa`.

## Dívidas conhecidas (27/09/2026)

- **Git (HISTÓRICO, resolvido em 12/11/2026, commit 1da7784):** o trabalho de 24 a 27/09 não tinha sido commitado. Em 27/09 o repositório já
  estava **privado** e o deploy na Vercel passou, então o vínculo GitHub ↔ Vercel está resolvido.
- **Instagram (coleta do perfil da Hórus)**: leitura pública bloqueada pela Meta; só com a API oficial
  (token em Ajustes). Handle: **@horusagencia.br** (confirmado em 27/09/2026; o token da API do
  Instagram já está em `ferramentas/social/.segredos/`, caminho "login do Instagram", graph.instagram.com).
- **Vercel Hobby** é não-comercial no papel: decidir entre Pro e Netlify/Cloudflare.
- A conta `qa.claude@hounddog.dev` existe só para os testes automatizados; pode ser removida
  em Ajustes → Operadores quando não for mais útil.
- Histórico: o WhatsApp (pendente em 17/09) está conectado (conferido no status do Farejador em 26/09).
