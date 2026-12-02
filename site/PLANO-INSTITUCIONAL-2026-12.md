# Site institucional da Hórus para empresas médias e grandes: plano para discutir (02/12/2026)

> Pedido do Marcelo (02/12): uma nova versão do site, "mais profissional, mais institucional, algo realmente para
> mostrar para grandes empresas", para discutir e colocar em prática logo.
> Este arquivo é o plano, não o site. Nada foi mexido no site no ar.
> Parte do que já está decidido em `site/PLANO-HOME-2026-11.md` (18/11), `site/PLANO-SERVICOS.md`, `site/CLAUDE.md`,
> `_memoria/empresa.md`, `estrategia.md`, `comercial.md`, `integridade.md` e `portfolio/README.md`.
> Status: **esperando as seis decisões do Marcelo** (seção 9). A Hórus está pausada até depois da prova de 06/12.
> Revisado em 02/12 (noite) para seguir a skill `/criar-site` do repositório, como o Marcelo pediu: seção 0 nova, passe
> duplo e texto por seção na seção 5, estilo, cor e tipo na seção 6, e os primeiros passos na ordem das etapas.

---

## 0. Onde este plano está na `/criar-site`

**Modo: Repaginar** (o site existe em `horusagencia.com.br`). A etapa 1 vira a auditoria do site atual
(`references/auditar-site-existente.md`) mais o estudo de 2 concorrentes com a `/estudar-site`.

| Etapa | Situação |
|---|---|
| 0. Contexto e material | ✅ feita aqui (abaixo) |
| 1. Pesquisa | 🟡 parcial: auditoria rápida feita; teardowns de agência reaproveitados; **faltam os 2 concorrentes da praça** |
| 2. Direção | 🟡 plano com passe duplo feito; **faltam** a escolha do estilo, `kit-cor`, `kit-tipo` e, se ele quiser, os comps |
| 3 a 6 | ⏳ depois das decisões |

### Etapa 0: contexto e material

- **Objetivo em uma linha:** o site da Hórus que convence uma empresa média ou grande a marcar a primeira conversa,
  sem precisar de indicação.
- **Ação principal:** agendar uma conversa de 30 minutos (formulário de empresa ou agenda). WhatsApp fica como segunda
  via. Hoje o site só tem WhatsApp e `mailto:` para um Gmail, e nenhum formulário.
- **O pedido literal chega lá?** Só em parte. Site novo sem case com número, CNPJ e e-mail no domínio ainda perde para
  agência com carteira. Por isso a seção 7 (o que falta) anda junto do site, não depois.
- **Dossiê:** é peça da Horus, então o dossiê é `site/CLAUDE.md`, `PLANO-HOME-2026-11.md`, `PLANO-SERVICOS.md`,
  `identidade/` e `_memoria/`. Sem conselho regulador para a Hórus; mas os cases de clientes regulados (Aion, Novare)
  passam pela régua do conselho de cada um antes de aparecer.
- **Material real que existe:** logo e brandbook (`identidade/`), avaliação do Nelson no Google, o site do Grão da Serra
  no ar, prints dos quatro trabalhos do portfólio, telas do sistema da casa (Hounder) para mostrar com dados de exemplo,
  o contador sem cookie (`medida.js`) no site da Débora desde 16/11.
- **Material que falta:** `[FALTA: autorização de case e números do Grão da Serra]`, `[FALTA: confirmar se Novare, IRS e
  VerdiServ são clientes e se autorizam case]`, `[FALTA: foto e bio dos sócios]`, `[FALTA: CNPJ e razão social]`,
  `[FALTA: e-mail no domínio]`, `[FALTA: política de privacidade]`, `[FALTA: o diferencial]`.
- **Peça pronta antes de gerar:** a página `criacao-de-sites.html` (base clara de leitura, aprovada em 16/10), o arco de
  luz da chamada final, os cinco compromissos e o portfólio da home atual.

### Etapa 1: o que já foi feito e o que falta

**Auditoria rápida do site atual** (pela lente da empresa grande, pelo código do repositório, sem abrir o site no ar):
- Três camadas animadas na home (fundo WebGL, logo 3D, partículas) contra o teto de uma assinatura por página do
  `60-motion.md`; só a logo 3D pesa 8,4 MB (`assets/3d/`), e a pasta `assets/` tem 34 MB.
- Cinco cores de acento nos cards de compromisso (azul, violeta, verde, laranja, rosa): a auditoria pede um acento só.
- Escuro do começo ao fim, com efeito de vidro: lê como "agência de IA", o denominador comum de `agencias-ia-dez-sites.md`.
- Sem formulário, sem página de privacidade (a palavra só aparece na promessa do serviço de site), contato em Gmail.
- Sem página de método, de quem somos, de cases com resultado, nem de segurança e dados.

**Teardowns reaproveitados** (`referencias/sites/README.md` primeiro, como manda a etapa 1):
`agencias-paginas-de-servico-2026-10.md` (Instrument, Clay, Locomotive, Huge: base de leitura clara e o escuro marcando
a prova) e `agencias-ia-dez-sites.md` (o que não fazer). Lidos hoje, sem teardown: Ana Couto e Instrument (seção 3).

**Falta:** 2 concorrentes reais da praça, agências da Bahia ou do Nordeste que já atendem empresa média e grande, pela
`/estudar-site`, cada um virando teardown em `referencias/sites/`. A busca de hoje só achou diretórios; a lista sai
na etapa 1 de verdade, com Firecrawl e Playwright.

## 1. O que muda em relação ao plano de 18/11

O plano da home de 18/11 foi escrito para o **dono de negócio local**: a frase recomendada era "Tecnologia de empresa
grande no seu negócio". Para uma empresa grande essa frase não funciona, porque ela já é a empresa grande. Muda quem
lê e, por isso, muda o que a página precisa provar.

| | Plano de 18/11 (dono local) | Este plano (empresa média e grande) |
|---|---|---|
| Quem lê | O dono, no celular, entre um cliente e outro | Diretor de marketing, comercial ou sócio-gestor; muitas vezes repassa o link para um comitê |
| O que ele quer saber | "Isso me traz cliente?" | "Essa empresa aguenta o meu tamanho, tem método, cuida dos meus dados e mostra o retorno?" |
| Como decide | Conversa no WhatsApp | Lê o site antes de falar com alguém; descarta quem não se prova ali |
| Porta de entrada | Site + Google (Fase 1, R$ 1.200 a 2.000) | Um diagnóstico ou piloto com escopo e prazo fechados |

**O que fica do plano de 18/11 e já é bom para empresa grande:** peças que conversam (site, anúncio, CRM, atendimento e
painel ligados), o dono vê os números, "a gente usa o que vende" (a operação da própria Hórus como prova), o radar do que
funciona lá fora, os cinco compromissos, "você é dono de tudo" e a régua de honestidade de `integridade.md`.

**O que sai:** a frase do dono local, o tom de bairro, e o excesso de efeito na home (logo 3D de 8,4 MB, partículas,
três camadas animadas). Comprador de empresa grande lê "agência de efeito"; a própria casa já registrou isso como
antipadrão em `_memoria/design/60-motion.md`.

## 2. A quem o site fala

**Hipótese a confirmar (decisão 1):** empresas médias e grandes da Bahia e do Nordeste que já têm marketing rodando,
mas com peças soltas e fornecedores diferentes, e que não conseguem ligar o investimento ao que entrou no comercial.

Quem lê, em ordem:
1. **Quem decide:** diretor de marketing ou comercial, ou o sócio-gestor em empresa familiar grande.
2. **Quem avalia:** o analista de marketing, o TI (quer saber de acesso, dados e LGPD) e o compras (quer CNPJ, contrato,
   nota fiscal).

Setores onde a prova que temos encaixa melhor (escolher um ou dois, não todos): agronegócio e indústria que vende para
empresas (o Grão da Serra é B2B), serviços prediais e facilities, redes de saúde privada, construtoras e
incorporadoras, educação privada.

## 3. O que o comprador grande procura no site (pesquisa de 02/12)

- A Hinge Research diz que 82% dos compradores de serviços profissionais avaliam o fornecedor pelo site, e que a maioria
  descarta empresas antes de conversar. O site é a primeira reunião.
- O que eles procuram, nas fontes lidas: o que a empresa faz dito sem esforço; cases com setor, problema, abordagem e
  resultado medido; quem são as pessoas (sócios com nome e rosto); como trabalham (método, prazos, ritos); segurança e
  dados (acessos, LGPD, quem é dono do quê) sem precisar ligar para perguntar; mais de um caminho de contato (conversa
  agendada, formulário, e-mail).
- **Ana Couto** (branding, atende Natura, BASF, KraftHeinz): home curta, um método próprio com nome ("É, Faz, Fala"),
  serviços listados como etapas, parede de logos e cases no formato desafio, primeiros passos, estratégia, método,
  implementação, resultados. O case da Caixa Seguradora traz número (96 ideias, 10 iniciativas, 3 produtos priorizados).
- **Instrument** (Google, Nike, Stripe): três frentes por capacidade, cada uma com case ligado, um depoimento com nome e
  cargo, prêmios. Tom seguro e curto.

**O que isso diz para a Hórus:** a parede de logos e os prêmios são a prova das grandes, e a Hórus ainda não tem. O que
a Hórus pode mostrar de verdade hoje é **método visível, a própria operação funcionando, transparência sobre dados e uma
porta de entrada de baixo risco**. O site ganha por aí, não por imitar quem tem 30 anos de carteira.

Fontes: hingemarketing.com/blog/story/the-top-11-mistakes-your-b2b-website-should-avoid,
lowcode.agency/blog/b2b-website-for-enterprise-sales, news.designrush.com/b2b-website-trust-credibility,
anacouto.com.br/en/agencia-de-branding, anacouto.com.br/en/cases/caixa-seguradora-design-de-servico,
instrument.com/services (lidas em 02/12/2026).

## 4. A mensagem principal

Opções para o título da home (a recomendada primeiro, decisão 3):

1. **"Marketing, dados e IA funcionando como um sistema só."**
   Subtítulo: "Ligamos site, captação, atendimento e painel da sua empresa, com cada etapa medida e o controle na mão do
   seu time." Diz o que a casa faz sem verbo de folheto e já carrega o argumento das peças ligadas.
2. "Do primeiro clique ao contrato, tudo medido." Forte para diretor comercial, mas promete atribuição até a venda, e o
   CRM com WhatsApp ainda não foi entregue a ninguém (`produtos/README.md`). Só quando houver um caso rodando.
3. "Tecnologia e IA aplicadas ao crescimento da sua empresa." Segura e genérica; qualquer agência diria.

Regras que valem para toda a copy: a página **oferece** o que a Hórus constrói, nunca diz que cliente já usa o que não
foi entregue; nenhum número de resultado sem case com número; nada de "alavancar", "transformar", "soluções completas";
sem travessão como separador.

**[ESPAÇO DO DIFERENCIAL]:** outra tarefa está buscando o diferencial da Hórus. Quando ela fechar, o diferencial entra
em três lugares: o subtítulo da home, a seção 3 da home (abaixo) e o nome do método. Se o diferencial for forte o
bastante, ele pode virar o próprio título no lugar da opção 1.

## 5. Estrutura de páginas

```
Home
Soluções            (quatro frentes por resultado, uma página cada)
  Presença e marca digital      site institucional, Google, conteúdo
  Captação e vendas             tráfego pago, páginas de destino, CRM
  Atendimento e operação com IA agentes no WhatsApp e no site, automações, sistemas sob medida
  Dados e painel                medição sem cookie, painel do gestor, relatório que fecha com o comercial
Cases               índice + uma página por case
Como trabalhamos    o método, etapa por etapa
Sobre               quem somos, os sócios, o sistema próprio, dados da empresa
Segurança e dados   LGPD, acessos, quem é dono do quê, o que medimos e o que não medimos
Contato             conversa agendada, formulário de empresa, e-mail, WhatsApp
Política de privacidade
Depois, quando houver material:  Insights / Radar,  Setores
```

Cinco itens no menu (Soluções, Cases, Como trabalhamos, Sobre, Contato) e um botão ("Agendar conversa").
As páginas de serviço para negócio local (`criacao-de-sites.html` e as de `PLANO-SERVICOS.md`) continuam existindo,
fora do menu principal, para a prospecção local (decisão 2).

### Passe duplo da home

**Passe 1, o que sai por reflexo:**
```
Fundo claro, título "Soluções digitais para empresas que querem crescer", parede de logos de clientes, trinca de
números ("+50 projetos"), seis cards de serviço com ícone, depoimentos em carrossel, formulário no fim.
```
**Eu chegaria aqui em qualquer agência que vende para empresa?** Sim. É a home institucional de toda agência B2B, e a
Hórus nem tem a parede de logos nem os números para preencher: ficaria um molde vazio, ou com dado inventado.

**Passe 2, o plano revisado:** a prova sai do que a Hórus tem de verdade (o método aberto, a própria operação
funcionando, a regra de dados) e não da carteira que ainda não tem. Saem a parede de logos, a trinca de números e os
cards com ícone; entram a mesa das janelas ligadas (já validada no plano de 18/11) e uma página de método que diz prazo e
entregável. A ordem abaixo é a revisada.

### A home, seção por seção, com o texto

1. **Abertura:** título, subtítulo e dois caminhos: "Agendar conversa" e "Ver como trabalhamos". Ao lado, a mesa com as
   janelas ligadas do plano de 18/11 (site, anúncios, conversas, CRM, painel), com o selo "Demonstração".
   Texto: título e subtítulo da seção 4, opção 1.
2. **O problema da empresa grande:** três frases, sem dado inventado.
   Texto: "O site é de uma agência, o anúncio é de outra, o atendimento é do seu time e o relatório de cada um diz uma
   coisa. No fim do mês, ninguém consegue dizer quanto do que entrou no comercial veio de cada real investido. A Hórus
   liga essas peças para que essa conta feche."
3. **[ESPAÇO DO DIFERENCIAL]**. Texto: `[FALTA: o diferencial, da outra tarefa]`.
4. **O que fazemos:** as quatro frentes, em verbo, cada uma levando à sua página. Sem cards com ícone.
   Texto: "Presença e marca digital: montamos o site e o perfil no Google, rápidos no celular e medidos." / "Captação e vendas:
   anunciamos para quem procura e entregamos cada contato com a origem." / "Atendimento e operação com IA: agentes que
   respondem, agendam e passam para o seu time." / "Dados e painel: um painel que o seu diretor abre no celular."
   ⚠️ O "agentes que respondem" só entra quando um agente rodar em cliente; até lá, "montamos agentes que...".
5. **Como trabalhamos:** o método em quatro etapas com prazo e entregável em cada uma (abaixo).
   Texto: "Começamos pequeno e medido: um diagnóstico com escopo e prazo fechados, um piloto, e só depois o resto."
   `[FALTA: prazo e preço do diagnóstico]`.
6. **Prova:** cases no formato de empresa grande (abaixo) e "a gente usa o que vende": telas do sistema da própria Hórus
   com dados de exemplo e nenhum lead real.
   Texto: `[FALTA: case do Grão da Serra com número e autorização]` + "A própria Hórus roda num sistema que construímos:
   CRM, agentes que pesquisam e escrevem, resumo das 8h e painel. As telas abaixo são dele, com dados de exemplo."
7. **Segurança e dados:** o resumo em quatro linhas e o link para a página.
   Texto: "Domínio, contas e dados ficam no nome da sua empresa." / "Medimos sem cookie e sem identificar quem visita: o
   nome aparece quando a pessoa chama." / "Acesso só de quem precisa, retirado no fim do contrato." / "Escopo, prazo e
   preço fechados antes de começar." ⚠️ A terceira linha é regra nova: só entra se o Marcelo topar.
8. **Quem faz:** os sócios com nome, foto e o que cada um toca. Texto: `[FALTA: nomes, fotos e bios]`.
9. **Compromissos** (os cinco de hoje) e **chamada final** (o arco de luz da home atual fica).
   Texto da chamada: "Vamos olhar o que a sua empresa já tem?" + botão "Agendar conversa".

### O método (página "Como trabalhamos")

| Etapa | O que acontece | O que a empresa recebe |
|---|---|---|
| 1. Diagnóstico | Leitura do que existe: site, Google, anúncios, atendimento, CRM, números | Mapa da jornada do cliente, o que está solto, plano priorizado |
| 2. Piloto | Uma frente montada e medida num escopo pequeno | A primeira peça no ar e o primeiro número |
| 3. Implantação | As outras peças ligadas à primeira | O sistema completo, com acesso do time da empresa |
| 4. Acompanhamento | Revisão mensal com o painel aberto | Relatório que bate com o comercial e a próxima prioridade |

Prazos e preço do diagnóstico ficam com o Marcelo e o Conselho; o site pode dizer "escopo e prazo fechados antes de
começar" sem número até isso ser decidido. O diagnóstico é a porta de entrada para empresa grande: ela compra um
piloto antes de comprar um contrato.

### O formato de case

Desafio, contexto (setor, porte, região), o que fizemos, o que foi entregue, o resultado medido com a data da medição,
depoimento com nome e cargo (só com autorização por escrito), e o link para o trabalho no ar. Case sem número sai como
"projeto", não como "case".

## 6. Direção visual (etapa 2 da `/criar-site`)

- **Estilo:** a marca da Hórus vence (`identidade/`). Pelo `92-catalogo-de-estilos.md`, o segmento "consultoria, B2B"
  aponta para o grupo **Corporativo & Confiável**; dentro dele sugiro **professional** (tipografia moderna, identidade
  confiável), não **enterprise** (painel de dados demais para uma home). Um estilo por peça (decisão 4).
- **Base:** clara de leitura, com a noite da casa (`#0A0B0F` da marca ou o `#000206` de hoje, escolher um) e o azul
  `#0077ff` em pontos fortes: abertura, mesa das janelas, chamada final. É o modelo da `criacao-de-sites.html` (16/10) e
  o padrão da Instrument e da Clay no teardown de 16/10: o escuro marca a prova, não o capricho.
- **Um acento só:** o azul. Os cinco acentos dos compromissos viram um.
- **Cor:** paleta por papel e contraste medido com o `kit-cor` antes do HTML.
- **Tipo:** escolher com o `kit-tipo`, com licença conferida. Hoje convivem Bricolage, Hanken e Newsreader (home) e DM Sans
  (página de serviço); o site novo fica com uma família de título e uma de texto, as mesmas em todas as páginas.
- **Movimento:** uma assinatura por página (a mesa das janelas na home). Saem da home a logo 3D (8,4 MB) e as partículas.
  A velocidade vira prova: empresa grande testa no celular do diretor.
- **Comps no ChatGPT:** a direção é nova para a casa, e a skill recomenda mostrar em imagem antes do HTML: 5 a 7 imagens,
  uma por seção, na horizontal (`references/comps-no-chatgpt.md`). Gerar pelo Chrome do Marcelo é ação dele: ele gera e
  traz, ou dá o ok (decisão 6).

## 7. O que falta para o site se sustentar

| Falta | Por que pesa para empresa grande | Onde está hoje |
|---|---|---|
| Case com número | É a primeira coisa que o comprador procura | Grão da Serra concluído em 21/10; autorização de case e números do Google pendentes desde 22/10 |
| Confirmar Novare, IRS Performance e VerdiServ | Estão no portfólio do site como trabalhos reais; não aparecem na lista de clientes de `empresa.md` | `[FALTA: são clientes reais e há autorização para usar como case?]` |
| Depoimento com nome e cargo | Prova de terceiro | Só a avaliação do Nelson no Google; precisa de autorização |
| CNPJ e razão social | Compras não cadastra fornecedor sem CNPJ | Marco 1 (26/12), sociedade antes |
| E-mail corporativo | Formulário e proposta saindo de Gmail pessoal derrubam a confiança | Nenhum endereço @horusagencia.com.br no repositório |
| Contrato revisado | Empresa grande pede contrato, não aceite | Contrato padrão de 16/10, falta o advogado |
| Sócios com foto e bio | Comprador quer saber quem vai cuidar da conta | Não existe; e o Antônio está fora da Hórus por enquanto |
| Política de privacidade e página de dados | O TI da empresa pergunta | Não existe; o contador sem cookie (`medida.js`) já é argumento |
| Diferencial | Sem ele, a home cai no "agência de IA" de 2026 | Outra tarefa em andamento |
| Número da própria Hórus | Prova sem cliente | A campanha da Hórus no projeto Tráfego, quando rodar |

## 8. Primeiros passos (depois de 07/12), na ordem da `/criar-site`

1. **Marcelo responde as seis decisões** da seção 9 (uma mensagem basta).
2. **Etapa 0, material:** pedir ao Nelson a autorização de case e os números do Google e do Search Console; confirmar
   Novare, IRS e VerdiServ; e-mail no domínio; foto e bio de quem aparece; o CNPJ segue no Marco 1.
3. **Etapa 1, pesquisa:** os 2 concorrentes da praça pela `/estudar-site`, com teardown em `referencias/sites/`, e a
   auditoria completa do site atual pelo `auditar-site-existente.md`.
4. **Etapa 2, direção:** ler `00-anatomia`, `90-antipadroes`, `99-checklist`, `50-copy-de-interface` (formulário) e
   `60-motion`; fechar estilo, `kit-cor` e `kit-tipo`; refazer o passe duplo com o que a pesquisa trouxer; comps, se ele
   quiser, aprovados antes do HTML.
5. **Etapa 3, construção:** em `site/`, com commit de "antes" a cada rodada grande; home, Como trabalhamos e Segurança e
   dados primeiro, porque não dependem de case. Encaixar o diferencial quando a outra tarefa fechar.
6. **Etapas 4 e 5:** `conferencia-no-ar.cjs` em 360, 390, 768 e 1440, detector do impeccable, a régua contra os
   concorrentes; prévia na Vercel sem indexar. O domínio só com o sim do Marcelo, comparando a pasta com o que está no ar
   antes (lição de 16/10).
7. **Etapa 6:** nota e próxima tarefa no Hounder.

## 9. Decisões do Marcelo

1. **Quem é a empresa grande:** médias e grandes da Bahia e do Nordeste, com um ou dois setores escolhidos. Recomendo
   sim, e os setores são seus.
2. **Um site só:** a home e as páginas institucionais falam com empresa média e grande; as páginas de serviço para
   negócio local continuam, fora do menu. Recomendo sim, porque a esteira de prospecção de hoje é local.
3. **A frase:** opção 1, "Marketing, dados e IA funcionando como um sistema só", até o diferencial chegar.
4. **Visual:** estilo professional (Corporativo & Confiável), base clara com a noite em pontos, um acento só; sai a
   logo 3D e saem as partículas da home. Recomendo sim.
5. **Quem aparece em "Quem faz":** só você, ou você e o Antônio.
6. **Comps no ChatGPT antes do HTML:** 5 a 7 imagens, uma por seção. Recomendo sim, porque a direção muda bastante;
   gerar no seu Chrome é com você (gera e traz, ou me dá o ok).

Respostas: "tudo como recomendado", o número que muda, ou "não". Este plano substitui o de 18/11 como plano da home
quando for aprovado; até lá os dois ficam guardados.
