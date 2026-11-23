# Plataformas conectadas para negócio local: Owner, Weave, Podium e V4 (18/11/2026)

> Pedido do Marcelo (18/11): repensar o site da Horus com uma página por serviço, começando por criação de sites,
> e vender o site como a frente de um sistema conectado com IA (Instagram, contatos, painel do dono, posts gerados
> dentro), "o que tem na gringa e ainda não chegou no Brasil".
> Método: Firecrawl (`firecrawl_scrape` com pergunta), lendo a ordem das seções, as provas e as frases.
> Lidos: **Owner** (owner.com, restaurante, EUA), **Weave** (getweave.com/industry/dentistry, odontologia, EUA),
> **Podium** (podium.com, negócio local, EUA), **V4 Company** (v4company.com, Brasil).
> Não abriu: GoHighLevel (a home redireciona para uma página sem conteúdo legível pelo robô). Não estudado.
> Já no acervo e reaproveitado: Linearity (hero que é o produto), Pear (página em capítulos), Cofounder.

## O que cada um vende, numa linha

| Quem | A frase que segura a página | O que o dono compra |
|---|---|---|
| **Owner** | "Give your restaurant the same tech as the big brands" | Site com IA + app próprio + pedido online + marketing automático. Abre com um **diagnóstico** ("website health score 36/100") |
| **Weave** | "Everything your dental practice needs on one platform" | Telefone, mensagem, agenda pelo site, lembrete, pagamento, pedido de avaliação e recepcionista de IA, tudo num lugar |
| **Podium** | "From missed opportunities to an AI operating system that scales" | Um "AI Employee" que responde, qualifica e agenda; seção "antes da Podium / com o seu funcionário de IA" |
| **V4** | "V4 é marketing. Marketing é venda." | Assessoria modular (Saber, Ter, Executar, Potencializar), prova por número de case e certificação |

## O padrão comum (o que se repete nas três de fora)

1. **A categoria é "plataforma", nunca "site".** O site aparece como uma das peças, ao lado de agenda, mensagem e
   avaliação. A promessa é o dono parar de perder o que já chega.
2. **A prova é o produto na tela.** Print do painel, celular com a conversa, número do painel. Nenhuma usa foto de
   banco de gente sorrindo para explicar o que faz.
3. **"A tecnologia dos grandes, no negócio pequeno"** (Owner) é o argumento de exclusividade. É exatamente a ideia do
   Marcelo: trazer o que funciona lá fora e ainda não chegou aqui.
4. **Antes e depois do sistema** (Podium): o mesmo dia do negócio, com e sem. Explica a integração sem diagrama técnico.
5. **Uma página por nicho** (Weave tem `/industry/dentistry`; Podium tem cards por setor). Odontologia é nicho com
   página própria nos dois.
6. **Crenças da empresa assinadas pelo dono** (Owner: "3 beliefs", com foto do CEO). Dá rosto sem depoimento.
7. **CTA único: "ver a demonstração"** (Owner, Weave, Podium). Ninguém pede orçamento na primeira tela.

## O que não se copia

- 🔴 **Os números de case** (Owner +970%, Weave +28% de pacientes novos, Podium 60 mil empresas). São deles. A Horus
  não tem case com número ainda; sem número, prova é a demonstração funcionando e o que está no ar (`integridade.md`).
- 🔴 **As frases da V4 e da G4 ao pé da letra** ("marketing é venda"). Leva-se o raciocínio: a V4 vende por módulo e
  certificação; a G4 vende a jornada que **começa** na venda (ampulheta). Copiar o slogan de outra marca denuncia.
- **"AI Employee" como nome.** Em português, "funcionário de IA" soa a substituir gente, e a objeção que mais ouvimos
  é "já tenho secretária" (`_gestao/catalogo/01-ideias-para-matutar.md`, ideia 3).
- **Rastrear quem é a pessoa que entrou no site.** Nenhuma das três promete isso: o nome aparece quando a pessoa fala
  (mensagem, formulário, ligação). Visita anônima é número, não ficha (LGPD).

## O que a Horus leva

- **O site como porta de um sistema que o dono enxerga**, com a página mostrando o painel funcionando (modelo
  Linearity: o hero é o produto) e marcado "Demonstração" enquanto não houver cliente com autorização.
- **Diagnóstico na entrada** (Owner): "veja como o seu site e o seu Google estão hoje" pode virar a porta da página,
  ligada à ideia 1 do catálogo (Raio-X).
- **O dia do negócio contado em cenas** (Podium, antes e depois), no presente: a busca, a visita, o clique no
  WhatsApp, a conversa que vira contato, o dono olhando tudo à noite.
- **Página de nicho para odontologia** (Weave), com as travas do CFO valendo para o que a página promete ao dentista.

---

## Rodada 2 (18/11): Awwwards, pedido do Marcelo

> Método: Playwright na busca do Awwwards (crm, dashboard, ai platform, marketing agency, analytics, paid media,
> performance marketing, growth agency), ficha de cada candidato (prêmio e endereço real) e telas em 1440 px nos que
> serviam. Telas no scratchpad da sessão. **Achado de método:** o filtro por categoria do Awwwards não funciona pelo
> endereço; a busca por texto funciona. Para tráfego e CRM o Awwwards é fraco: os premiados são estúdios e
> portfólios, e os sites de tráfego e CRM que aparecem são só indicados, quase todos de molde.

| Site | Prêmio | O que é | O que a Horus leva | Nota |
|---|---|---|---|---|
| **RI/OS** (robertoizquierdo.com) | Indicado | Portfólio que vira um sistema operacional: barra de menu, dock, janelas que abrem, mexem e ficam lado a lado, widgets, terminal | **A interface no jeito do macOS que o Marcelo pediu.** A janela clara com sinal vermelho, amarelo e verde sobre fundo escuro, o dock embaixo e o widget de "atividade" do lado (no RI/OS é o LinkedIn; no nosso, as visitas do dia) | 9 |
| **Patch AI** (thepatchsystem.com/ai) | Menção honrosa | Sistema para clínica: atendente de IA no telefone, CRM, agenda que se enche sozinha. "Your clinic, running itself" | **A página do CRM.** Abre com as dores em lista ("leads parados na caixa", "retorno que escapa", "contratar secretária é caro"), depois um cartão numerado por módulo (02 atendente, 03 agenda), três planos com nome e fecho "sua clínica rodando sozinha" | 8 |
| **Randolph Scott Bell** (randolphscottbell.com) | Indicado | Empreiteiro da Flórida com oito frentes. O site mede o telhado do cliente em 3D e mostra o preço antes ("See your price first"). Feito e cuidado por um agente de IA (Claude) | **Ferramenta dentro do site do cliente** (o dono do negócio ganha mais que uma vitrine) e o registro profissional visível como prova. Serve de exemplo na página de site: "o seu site pode calcular, mostrar, agendar" | 8 |
| **Imogen** (vendredi-society) | Menção honrosa | "Smarter Marketing. Embedded AI." Entrada com som, habilidades da IA mostradas uma por uma | Só a ideia de mostrar a IA como habilidades nomeadas. A entrada com som trava o visitante: não copiar | 6 |
| **Rockleads** (rockleads.com.br) | Indicado | Agência brasileira de tráfego pago | **Copy, não visual:** "não prende clientes em contrato", "antes de investir, clareza primeiro". O visual (foto de banco, faixa de logos, aviso de cookie por cima) é o que evitar | 4 |
| **Teamgate** (teamgate.com) | Indicado | CRM para pequena empresa | Contraexemplo: mascote, faixa de selos e cookie por cima. Só a frase "CRM sem o preço do Salesforce" mostra o ângulo de preço | 3 |
| **Adsorb** (adsorb.io) | Menção honrosa | Agência de mídia paga | Contraexemplo de agência de IA genérica: fundo escuro, título com degradê, arco de pontos | 4 |

### O que a rodada 2 acrescenta

- **A interface macOS tem molde premiado (RI/OS).** É a assinatura das quatro páginas: cada serviço abre a sua
  janela no mesmo "computador da Horus".
- **CRM se vende pela lista de dores do dono, nunca pela lista de funções** (Patch). Para odonto, as dores já estão
  nos nossos cards (retorno de orçamento, lista de espera, lembrete).
- **Tráfego pago não tem boa referência no Awwwards.** A base da página de tráfego vem do nosso manual
  (`_memoria/trafego/`) e da Podium/Owner (o dono vê o que entra), não de agência de mídia.

---

## Rodada 3 (18/11): agências de tecnologia, IA, automação e sistemas (para a HOME da Horus)

> O Marcelo corrigiu o alvo: a peça é a **home da agência**, com tudo o que a Horus vende (site, Google, tráfego pago,
> CRM, sistemas, agentes de IA). Mesmo método do Awwwards. **Achado de método:** busca com duas palavras no Awwwards
> ("ai agency", "automation agency") devolve a mesma lista genérica; busca de uma palavra ou termo exato funciona melhor.

| Site | Prêmio | O que é | O que a Horus leva | Nota |
|---|---|---|---|---|
| **Telemyr** (telemyr.com) | Indicado | "Ops + AI studio": planejamento, dados, automação e IA para marcas | **A tese da Horus, escrita por outra empresa.** "Every tool has AI now, but each one only sees its own data. We connect everything into one source of truth and build specialist agents that know your whole business." E o **mapa**: cada fonte (loja, anúncio no Google, anúncio na rede social, visitas do site, estoque, contas) liga por uma linha num centro só, e do centro saem o painel, a análise e o assistente. "Aponte um sistema para ver o que ele alimenta." Base clara, preto, sem enfeite | 9 |
| **Wiro** (wiro.ae) | Indicado | Sistema para agência: projetos, clientes, financeiro, social, anúncios, mensagens, relatórios | **"Organize o seu caos":** abre num escritório caótico e passa por uma janela para o sistema arrumado. A história do dono que usa seis apps e não sabe de onde veio o cliente. A abertura com imagem pesada se evita | 7 |
| **House of Giants** (houseofgiants.com) | Indicado | Estúdio de software sob medida | **"We build it, you own it"** (é o compromisso da Horus) e o começo em duas portas: "você sabe o que precisa" ou "você ainda não sabe o que construir". Cases contados pelo problema que chegou | 8 |
| **The Contenders** (thecontenders.co) | Indicado | Agência de marca e marketing | Só o lema "outcome over output" (resultado, não volume de peça). A página carrega pesada | 5 |

### O que a rodada 3 acrescenta para a home

- **O diferencial vira desenho:** as fontes do negócio ligadas num centro, e do centro saem o painel do dono e os
  agentes que conhecem o negócio inteiro (Telemyr). Junto com as janelas no jeito do macOS (RI/OS), é a assinatura.
- **Do caos ao sistema** (Wiro) é a história que o dono reconhece na hora.
- **"Você é dono do que a gente constrói"** aparece nas agências de tecnologia sérias (Giants, Telemyr: "own your
  data, own your AI"). A Horus já promete isso; na home vira argumento, não rodapé.
