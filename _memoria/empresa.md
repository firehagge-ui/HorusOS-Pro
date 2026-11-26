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

O estado do dia está no Hounder; a tabela de pastas, com o conselho de cada um, em `clientes/README.md`. Aqui fica o que
define a carteira. O texto anterior, com o histórico de cada cliente desde julho, está no Git:
`git show a291f22:_memoria/empresa.md`.

- **Débora Reis** (arquiteta de interiores, Barra · CAU): fechou de boca em 04/11. Site e Google sem custo e 10% dos
  honorários do primeiro projeto de cada cliente que vier pelo site, por 12 meses. O Instagram (8 posts por R$ 350) parou
  antes de começar em 24/11. Nada de "Horus" no material dela.
- **Café Grão da Serra / Nelson** (café torrado, Brejões/BA): site no ar (cafegraodaserra.netlify.app), trabalho concluído
  em 21/10, primeiro case, com avaliação no Google da Horus. A família não planta: compra o grão e beneficia.
- **Mayara Barros** (psicologia, arte e filosofia · CFP): não pagante; o Instagram @universpsiquee na direção "Galeria".
- **Permita-se Fitness / Jaqueline** (estúdio multimodalidade, Boca do Rio): presença digital zero; o Google Meu Negócio
  vem primeiro. Parada desde agosto.
- **Leads em andamento:** Jubarte Projetos (Wagner Antunes, CAU), Aion Psicologia (CFP, revisão em 01/12), MB Barbearia
  (reabrir em 14/12), Paralela Film, Remox Brasil (CFM) e Clínica Michele Oliveira (CRBM).
- **Saíram** (pasta arquivada, com o comando para voltar, em `clientes/README.md`): Dr. Giovanni (ex-cliente desde
  27/08), Amparo Flores, Washington ("Delano"), Mullsanni Performance, Leal Oral Clinic, Sates Saúde, Casa Verona e
  Spaço Saúde.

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
