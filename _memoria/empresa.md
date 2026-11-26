# Empresa

> Memória central do negócio. O Claude lê esse arquivo antes de cada resposta.
> Aqui fica a AGÊNCIA. Cada cliente tem pasta própria em `clientes/<nome>/`.

**Nome:** Horus
**Negócio:** Agência de marketing digital com IA (opera sobre o sistema Horus OS)
**O que faz:** Constrói "máquinas" de marketing pra negócios — site, bot+CRM,
conteúdo/carrossel, tráfego — usando IA pra produzir e publicar em escala.
**Perfil:** Agência (equipe pequena) atendendo múltiplos clientes em paralelo.
**Atende clientes:** negócios locais / profissionais que precisam de presença
digital que gera agenda (a conta prioritária viva hoje é a **Amparo Flores**, fechada em
03/09 e em produção da Fase 1; o **Washington/mentoria** adiou em 06/09 e está em
follow-up frio; a Aion está **engavetada desde 01/09/2026**).
**Contato operacional:** Marcelo.

## Princípios, visão e objetivos (declarado pelo Marcelo, 28/08/2026)

Texto de marca a citar em qualquer peça da Hórus (também em `identidade/design-guide.md`):

- **Visão:** projetar experiências modernas e estratégicas para marcas de todos os
  tamanhos, alinhadas às tendências e tecnologias atuais.
- **Como:** usando o que há de melhor e mais moderno no mercado em tecnologia, com uma
  equipe criativa e especializada.
- **Objetivo:** entregar soluções estratégicas e de alta qualidade para todos os
  setores, com estratégias digitais inteligentes que geram **experiências mensuráveis**,
  não só bonitas de olhar.
- **Princípio de execução (integridade):** estratégia e execução na mesma casa; o
  cliente aprova antes de ir ao ar e é dono do que foi feito (site, contas, acessos);
  preço fechado antes, sem surpresa; nada sensível vai ao ar sem o responsável assinar.

## Serviços (a "Máquina")

Entrega por prioridade, um bloco por vez — nunca "product-dump":

1. **Site** — fundação (one-page, mobile-first, premium)
2. **Bot + CRM** — captura e agenda 24/7
3. **Conteúdo / carrossel automático** — autoridade contínua
4. **Tráfego / ads** — escala

Também: SEO local, propostas comerciais, relatórios.

**Catálogo completo de serviços (o que a Hórus faz — declarado pelo Marcelo em
28/08/2026, atualizado em 31/08/2026, presente no site institucional `site/index.html`):**

1. **Sites e desenvolvimento web** — sites comerciais claros, site corporativo, landing
   page, UX/UI, WordPress. Estrutura clara · CMS editável · rápido no celular · SEO
   pronto para o Google · contato e WhatsApp · formulários que funcionam · o cliente é
   dono do site · suporte opcional.
2. **Agente e atendimento 24/7 (Bot + CRM)** — card NOVO no site (31/08/2026). Atendimento
   automatizado com IA integrado a um CRM simples: responde na hora · qualifica o lead ·
   agenda sozinho · histórico organizado · WhatsApp e site · passa pro humano quando
   precisa. É o bloco 2 da "Máquina". ⚠️ **Não confundir com o Icarus** (produto próprio,
   ainda em desenvolvimento, sem cliente): aqui é a oferta de SERVIÇO, e a peça não cita o
   Icarus nem promete resultado.
3. **Sistemas sob medida** (ex-"Software", reposicionado em 31/08/2026 a pedido do Marcelo,
   que achou o card "Software" vago) — para quando o site comum não basta: sistema de
   agendamento · painel de gestão · área de cliente (login) · automações e integrações ·
   controle de estoque · pagamentos · relatórios. Linguagem de negócio, sem jargão de dev
   (saiu "SaaS, API, DevOps"). ⚠️ **O CRM NÃO fica aqui** — para não confundir, o CRM vive
   só no card 2 (Agente/Bot+CRM), onde é o pipeline que o bot alimenta (decisão do Marcelo,
   01/09/2026).
4. **Loja virtual** (ex-"Comércio eletrônico") — catálogo organizado · página de produto ·
   checkout simples · pagamento online · frete e entrega · cupom e promoção · retorno do
   cliente · relatórios de venda. Saiu o jargão ERP/PIM.
5. **Marketing e anúncios (campanhas)** — estratégia de campanha · páginas de destino ·
   Google Ads · anúncios em redes sociais · direção criativa · rastreamento e atribuição
   · roteiro de testes · relatórios.
6. **Conteúdo e blogs** — estratégia de conteúdo · planejamento editorial · carrosséis e
   posts · artigos de SEO · blog e newsletter · FAQ e guias · atualizações de conteúdo ·
   avaliação de desempenho. ⚠️ O **card de Conteúdo foi removido da seção de serviços do
   site** em 01/09/2026 (decisão do Marcelo); o serviço continua na oferta (é o bloco 3 da
   Máquina), só não aparece como card na home institucional. Reavaliar se volta.
7. **Visibilidade local** — otimização do Google e do Google Meu Negócio · SEO local ·
   otimização do perfil · fotos e avaliações · páginas de reserva · mapa e rotas.

A "Máquina" acima (Site → Bot+CRM → Conteúdo → Tráfego) é a forma **empacotada** de
entregar isso para negócio local, na ordem de prioridade; este catálogo é a **oferta
completa**. Fonte viva: a seção de serviços de `site/index.html`.

**Ferramentas:** Firecrawl (pesquisa/scrape web) via MCP.

🔴 **Atualização de 07/09/2026 (Marcelo): o Higgsfield foi ABANDONADO de vez** ("não vale
a pena"). As 8 skills `higgsfield-*` foram removidas de `.claude/skills/`; não reinstalar,
não rodar o CLI, não recomendar. **Geração de imagem agora = só ChatGPT, manual, feita pelo
Marcelo** (ele gera e traz o arquivo; o Horus OS não gera imagem por conta própria).
Animação/3D segue por **WebGL/canvas/SVG na mão**. Regra viva na seção "Geração de mídia"
do `CLAUDE.md` da raiz.

> Histórico (superado): de 26/08 a 06/09/2026 o Higgsfield esteve **ativo** (CLI logado,
> plano starter, imagem via **GPT Image 2**; vídeo exigia Pro/Ultimate). Antes disso (05/08)
> já tinha sido dado como cancelado uma vez. Encerrou de vez em 07/09.
⚠️ A **API da OpenAI nunca existiu na operação** (correção do Marcelo, 20/08/2026):
ignorar qualquer menção a `OPENAI_API_KEY`.
Para imagem, o resultado é convertido para **WebP no tamanho de exibição** antes de
entrar em qualquer HTML: imagem gerada por IA sai em 2k e pesa megabytes.

## Sistema de design (desde 26/07/2026)

O conhecimento de site da agência vive em **`_memoria/design/`** (anatomia,
antipadrões, checklist, onde estudar; e desde 14/08/2026 os quatro fundamentos de
teoria — tipografia, cor, layout, composição — que são a camada de *porquê* por
baixo dos antipadrões, leitura de consulta e não de gatilho). O acervo de estudo
fica em **`referencias/sites/`** (teardowns de sites reais, gerados pela skill
`/estudar-site`), e o arsenal reutilizável em **`_biblioteca/`**: `motion/`
(GSAP/Lenis/WebGL) e `inspiracoes/` (fichas de padrão de componente/interação, o
nível entre o teardown de página e o snippet de código).

A regra de leitura obrigatória antes de qualquer HTML está no `CLAUDE.md` da raiz.
Existe porque o Claude não guarda nada entre conversas: correção que morre no chat
volta como erro no próximo site.

## Sistema de conteúdo (desde 03/08/2026)

O que a agência sabe sobre **carrossel, post e story** vive em
**`_memoria/conteudo/`**: os sete formatos narrativos, os pisos de legibilidade
(corpo com piso de 34px, nada de leitura abaixo de 24px), os antipadrões de peça
social e o checklist de entrega. Leitura obrigatória antes de qualquer copy de peça
social, igual ao `design/` antes de HTML.

O conteúdo foi extraído do **opensquad** em 03/08/2026 e o framework **não** foi
adotado. O motivo, mais duas decisões que continuam abertas para o Marcelo (contador
de slide e travar identidade de carrossel por cliente), estão em
`_memoria/conteudo/91-o-que-veio-do-opensquad.md`.

## Sistema de decisão (desde 26/07/2026)

O **Conselho** vive em `_conselho/`: constituição, seis cargos (estrategista,
criação, mídia, financeiro, operações e compliance), sete mentes de doutrina
(Hormozi, Cole Gordon, Jeremy Miner, Jeremy Haynes, G4, Full Sales System, The
Scalable Company) e três meta-avaliadores. Comandos: `/conselho`, `/debate`,
`/consultar`, `/comparar`. Portado do `/conclave` do Mega Brain.

Junto vieram duas regras que valem fora do Conselho também:
`_memoria/integridade.md` (nada inventado sobre cliente, dado que falta vira
placeholder marcado) e a skill `/verificar` (não declarar pronto sem evidência).

A descrição de cada função da operação está em `equipe/`, com tipo de executor
(Agente, Híbrido ou Humano) e nível de autonomia.

## Clientes ativos

> ⚠️ **Dr. Giovanni Nascimento (ex-cliente #1, implantodontia) foi removido da
> carteira em 27/08/2026** (decisão do Marcelo). Deixou de ser cliente da agência.
> A pasta `clientes/dr-giovanni-nascimento/` foi **preservada** (briefing, marca e
> site continuam no repositório como histórico), mas ele não entra mais na contagem
> de clientes nem na fila de prioridade. O número #1 fica vago; os demais (#2 a #7)
> mantêm os identificadores para não quebrar as referências cruzadas.
- **Jaqueline — Permita-se Fitness** (cliente #2) — estúdio multi-modalidade
  (hidroginástica, pilates, zumba, boxe, dança, ballet kids, nutricionista),
  Boca do Rio, Salvador/BA. Contexto completo em `clientes/permita-se-fitness/`
  (briefing + marca). Status: criando o **Google Meu Negócio** — presença
  digital começando do zero (sem Instagram ativo, sem site).
- **Aion Psicologia** (cliente #3, em prospecção — foi **prioridade principal de
  26/07 a 01/09/2026; ENGAVETADA desde 01/09/2026** por decisão do Marcelo) — clínica de psicologia com mais
  de 20 anos, Itaigara, Salvador/BA. Equipe de psicólogos, serviços de psicoterapia,
  avaliação e intervenção neuropsicológica, orientação familiar e profissional,
  grupo de apoio parental. Atende **presencial e online**. Contexto completo em
  `clientes/aion-psicologia/` (briefing + marca).
  Status em 30/07/2026: **site pronto e auditado**, **dez páginas**. Eram quatro
  (home, contato, especialidades, política de privacidade) até 30/07, quando os seis
  serviços ganharam página própria por decisão do Marcelo, e a `especialidades.html`
  virou o índice das seis. Rodada de design fechada em 28/07 (menu no celular,
  botânica da marca, contraste, escala tipográfica; detector da casa de 57
  antipadrões para 1 hoje, placar oficial em `_memoria/design/README.md`).
  Backup da versão anterior em `Backup 1/`.
  O que trava a publicação não é produção, é dado que só a cliente tem (sala,
  horário, telefone fixo, CRP da pessoa jurídica, responsável técnica, 2
  profissionais que faltam, destino do formulário). As páginas de serviço somaram
  **11 perguntas novas** para a reunião: página por serviço obriga a responder o que
  a página única deixava passar em silêncio.
  **Próximo passo: apresentar para a Maria Tutti**, a sócia-gerente, ou seja, para
  quem assina. O site vai ao ar pelo Vercel, e até o "sim" sobe com Deployment
  Protection ligada (veto de Compliance da sessão do Conselho de 26/07).
  Setor regulado (CFP) — compliance obrigatório em toda entrega.
  Origem: contato do sócio do Marcelo com uma das psicólogas da equipe.
- **Nelson — Café Grão da Serra** (cliente #4) — café torrado 100% arábica,
  artesanal, **B2B e B2C** (revenda para padaria, mercado, cafeteria, escritório,
  e venda ao consumidor final — confirmado pelo Nelson em 11/08/2026).
  Distrito Serrana, Brejões/BA. MEI ativo desde 20/03/2026 (negócio novo).
  Contexto completo em `clientes/grao-da-serra/` (briefing + marca).
  **Google Meu Negócio no ar e verificado** desde 31/07/2026. **Site institucional
  NO AR** desde 11/08/2026 (https://cafegraodaserra.netlify.app/, 27 rodadas de
  polimento, aprovado pelo Nelson) — status sempre atual em "ONDE PARAMOS" no topo
  de `clientes/grao-da-serra/CLAUDE.md`. O site não trava mais; o que segue aberto é
  a **autorização de uso como portfólio** (o pagamento da Horus no projeto) e as
  fotos reais. CRM foi pedido por ele, é trabalho pago com escopo próprio, e é o
  próximo bloco.
  Dois pontos que atravessam o projeto: a família **não tem lavoura** (o pai
  compra o grão maduro de produtores e faz pilagem, secagem, torra e moagem), e o
  nome colide com uma marca de café de 1995 que já detém `graodaserra.com.br`.
  Setor **não regulado** por conselho, mas valem as regras de alimento (sem
  alegação de saúde).
  Origem: o sócio do Marcelo já era amigo do Nelson.
- **Mayara Barros Soares** (cliente #5, **não pagante**) — psicologia com eixo em
  arte e filosofia, Salvador/BA. Pasta criada em 03/08/2026 em
  `clientes/mayara-barros/`. É a namorada do Marcelo, e mora em `clientes/` porque
  funciona como conta (tem briefing, marca, compliance de conselho e entregas
  recorrentes) e porque as skills da casa leem desse caminho.
  Objetivo: sair de Acompanhante Terapêutica e passar a atender por conta própria,
  online e em Salvador. Foco definido pelo Marcelo: **redes sociais**. Site e Google
  Meu Negócio ficaram de fora por ora.
  Status: `instagram/estrategia.md` e `instagram/stories.md` prontos, `marca.md`
  preenchido com a direção visual **"Galeria"** (pintura clássica emoldurada + ficha
  + leitura psicológica, modo claro), e o **post #1 "Xeque-Mate + Frankl" renderizado
  (8 slides)**. Perfil `@universpsiquee` com 0 posts e 191 seguidores.
  ✅ CRP **03/36219 confirmado ativo** (a bio é que está desatualizada em "estudante").
  Falta só o **e-Psi** para o CTA de atendimento online. Setor regulado pelo **CFP**,
  igual à Aion.

- **Amparo Flores** (cliente #6, fechou de boca em 03/09/2026, **entrada nunca caiu**; ⚠️ 15/10: o Varo nunca mais
  respondeu, geladeira. *Histórico: aqui dizia "✅ FECHADO em 03/09/2026".*) — floricultura tradicional
  no Largo da Graça, Salvador/BA, **desde 1972**, B2C. Pasta criada em 27/08/2026 em
  `clientes/amparo-flores/`. Chegou por relação (sócio do Marcelo). A **reunião presencial
  na loja em 03/09 fechou o cliente**: o site especulativo cumpriu o papel de peça de venda.
  Dono **Varo**, que **decide junto com a irmã** (ela tem loja própria e quer site + CRM
  dela: **segundo lead**). Escopo em duas fases: **Fase 1** (site com pedido caindo no
  WhatsApp) **R$ 1.200, já comunicado**, em produção; **Fase 2** (checkout, painel/CRM com
  estoque, recompra, agente de botões, frete) **sem valor comunicado**, a apresentar
  presencialmente. ⚠️ A máquina antiga (conserto do Google como isca → WhatsApp organizado)
  **foi superada**: os prints de 03/09 mostraram Google reivindicado e completo e WhatsApp
  Business com catálogo. Os eixos que sobraram: **coroa/luto, recompra e assinatura B2B da
  Graça**. **Não é setor regulado**, valem regras de comércio. Marca real: **roxo + laranja
  + creme** (da logo). WhatsApp de pedidos **(71) 9118-8740** (corrigido em 03/09/2026, era
  99118-8740, um "9" presumido a mais).
- **Washington — "W Delano" · mentoria de massagem tântrica** (cliente #7,
  ⚠️ **NÃO fechou por ora, adiado em 06/09/2026**) — Salvador/BA. Pasta criada em
  01/09/2026 em `clientes/washington-daablio/`; chegou pelo sócio do Marcelo, que já fez o
  dossiê de nicho + Conselho + roteiro da reunião (`dossie-reuniao-2026-09-01.md`).
  Instagram @spamassagezen (~9k seg.); produto: **mentoria vendida por site**, posicionada
  como **formação profissional em terapia tântrica** (mestre de ~28 anos como âncora).
  **Linha do tempo:** reunião 01/09 (destravou posicionamento e autoridade) → proposta
  **faseada** enviada 02/09 (Fase 1 R$1.200 + Fase 2 R$1.500, substituindo o R$2.500 cheio)
  → 06/09 **ele viu os valores e adiou** (alegou problema na família; pode ser real ou
  objeção de preço, não presumir). Status: **follow-up frio**, retomar quando ele sinalizar.
  ⚠️ **Compliance NÃO é conselho profissional** (não é CFO/CFP): a trava é **política de
  plataforma** (Meta/Google reprovam conteúdo sensual), processador de pagamento e risco
  de imagem — reposicionar do sensual para o terapêutico é a decisão nº 1. Integridade:
  nada de número de alunos, mídia ou resultado sem ele confirmar. Lição de fechamento em
  `_memoria/comercial.md`.
- **Mullsanni Performance** (lead #8, ⚠️ **LEAD em avaliação — não é cliente fechado**) —
  oficina de performance automotiva (remap de ECU/TCU, escapamento esportivo, preparação
  de importados), Lauro de Freitas/BA, ticket alto. Pasta criada em 07/09/2026 em
  `clientes/mullsanni-performance/` (`dossie-prospeccao.md` + `assets/`). Origem: o Marcelo
  viu a empresa no Bon Odori (06/09) e descobriu o **site fora do ar** (domínio não resolve
  DNS) e **zero tráfego pago** — as duas maiores alavancas. Empresa nova (~1 ano), **dois
  sócios** (Jordan + Nelson), decisão provavelmente conjunta. Oferta em fases pensada (Fase 1
  site de autoridade + GMB; Fase 2 recompra; Fase 3 tráfego), régua de preço interna, ainda
  **sem proposta enviada**. Abordagem travada: **gancho verdadeiro** ("vi vocês no Bon Odori,
  o site está fora do ar"), nunca pretexto falso. Setor **não regulado**. Contexto completo
  no dossiê.
- **Paralela Film** (lead #9, ⚠️ **LEAD com R1 marcada — não é cliente fechado**) — loja de
  película automotiva (insulfilm), estética e som na Av. Paralela, Salvador; PARALELA FILM LTDA, sócio
  Danilo, o irmão Daniel opera junto. Chegou por **ligação fria do Antônio** (30/09/2026). Pediu
  **tráfego pago, não site**: primeiro cliente de tráfego da Hórus. R1 que estava marcada para **segunda
  05/10/2026** (histórico) `[FALTA: aconteceu? resultado não registrado no Hounder]`. Proposta escolhida (01/10): **R$ 990/mês por 3 meses** como condição de primeiro case
  (com contrapartida) + verba de ~R$ 900 paga por eles direto à Meta. Risco: avaliações de 1★ de
  qualidade e agenda. Tudo em `clientes/paralela-film/` e no dossiê do Hounder.
- **Leal Oral Clinic** (lead #10, ⚠️ **LEAD conversando, não é cliente fechado**) — odontologia estética, Caminho das
  Árvores/Salvador, setor regulado (CFO). Indicação (é o dentista do Antônio). Quer IA que responda paciente no WhatsApp
  de um jeito humano e perguntou de tráfego. Primeiro cliente do Icarus. A Clinicorp já é a agenda dele: integrar, nunca
  vender CRM por cima. Tudo em `clientes/leal-oral-clinic/`. (Registrado pelo /atualizar em 14/10/2026, a partir do índice
  do `CLAUDE.md` da raiz.) ⚠️ 15/10: disse que não vai começar agora; geladeira.
- **Sates Saúde** (lead #11, ⚠️ **LEAD, não é cliente fechado**) — odontologia domiciliar, Salvador, setor regulado (CFO).
  Amigas de turma do Marcelo; abordagem em 06/10/2026 com a live na Band (08/10) como gancho; em 07 e 08/10 o Marcelo
  montou o perfil do Google sem custo, como case. Oferta maior: piloto de 60 dias sem honorário, com contrapartida. Nada
  se constrói antes do aceite. Tudo em `clientes/sates-saude/` (`playbook.md`). (Registrado pelo /atualizar em 14/10/2026.)
  ⚠️ 15/10: depois do perfil do Google entregue, sem retorno nem resposta.

## Peças e produtos da própria Hórus

Não são clientes, e por isso não moram em `clientes/`:

- **`site/`** — site institucional da agência, na raiz. Instagram oficial: `https://www.instagram.com/horusagencia.br/` (@horusagencia.br). WhatsApp: `(71) 99912-7514`. No ar em `https://horusagencia.com.br` desde 25/09/2026 (domínio no Registro.br, hospedagem Netlify), aberto ao Google. Tem `CLAUDE.md` e `PLANO.md`
  próprios, e a home foi refeita várias vezes entre 04 e 05/08/2026. O estudo das
  dez referências que definiram a linguagem está em
  `referencias/sites/agencias-ia-dez-sites.md`
- **Perfil da Empresa no Google** — verificado, nome **"Horus Agência"** (aprovado em
  26/09/2026), categoria "Agência de marketing digital", sem endereço público (atende em
  Salvador, Camaçari, Lauro de Freitas e Simões Filho), link para o site e WhatsApp. Detalhe e
  ajustes em `site/CLAUDE.md` (v48). Textos e fotos usados em `Downloads/Horus - Perfil do Google/`
- **`identidade/`** — marca da agência (peça institucional). Não confundir com
  `clientes/<nome>/marca.md`, que é a marca do cliente e vence em peça de cliente
- **Icarus** — agente de IA implantável, produto da Hórus, iniciado em 01/08/2026.
  Mora **fora deste repositório**, em `E:\Users\hagge\Downloads\Icarus`, por decisão
  de segurança: o agente roda shell e se conecta a WhatsApp de terceiros.
  Estado em 30/08/2026: **pesquisa concluída e fundação técnica decidida, nada
  construído ainda**, sem cliente. Fundação (superou o desenho de 01/08, que punha
  o Hermes como corpo em produção): **n8n em produção no cliente, Hermes só como
  oficina de dev**. Plano v1 consolidado em `PLANO-V1.md` na pasta do Icarus
  (arquitetura Docker + Coolify, WhatsApp em dois trilhos, cérebro Haiku 4.5, preço,
  primeiro caso/demo = Amparo). Em desenvolvimento pelo Marcelo e pelo Antonio. Não
  entra na fila de prioridade da agência por conta própria

## Regras do sistema

- Cliente novo → criar `clientes/<nome>/` com `briefing.md` e `marca.md` próprios
- **Duas pastas novas na raiz (26/07/2026):** `_conselho/` é o sistema de decisão
  da agência; `equipe/` é a descrição das funções da operação. Nenhuma das duas
  guarda material de cliente
- A marca de cada cliente vive em `clientes/<nome>/marca.md`; `identidade/` é a
  marca da **agência**, não do cliente
- **Duas pastas de "referência", não confundir:** `referencias/sites/` na raiz é a
  biblioteca de teardowns da agência, que serve a todos os clientes;
  `clientes/<nome>/referencias-*/` é material do cliente específico (print de
  Instagram, foto, lista de sites que o Marcelo mandou)
- Ao trabalhar num cliente, ler o `briefing.md` e o `marca.md` dele antes de produzir
- Clientes de setor regulado (saúde/odonto): checar as travas de compliance do
  próprio cliente antes de publicar qualquer coisa

## Contexto adicional

Fluxo padrão: estratégia/diagnóstico vem pronto (Mega Brain do próprio cliente ou
do Marcelo) → a Horus produz e publica. Não refazer a análise estratégica quando o
briefing já vem fechado; ir direto pra produção, perguntando só o prático que falta.
