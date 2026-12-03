# Ferramentas e skills citadas nos grupos de IA

> **Fonte:** grupos IA Business 1 a 5 (comunidade MazyOS) · **primeira gravação:** 02/12/2026.
> Tudo aqui é **citado no grupo, não testado pela casa**, salvo selo dizendo o contrário. Antes de instalar, ler o
> código e decidir com o Marcelo. Ferramenta que a casa já tem ganha a nota de comparação, não substitui nada sozinha.
> Cross-ref: `fluxos-com-agentes.md` (como usar), `seguranca.md` (skills de auditoria), `ferramentas/README.md` (o que a
> casa já roda).

## Oferta e venda

### 100M Offers framework (skill)
- **O que é:** skill que monta a oferta pelo método do Hormozi fazendo perguntas, valida e mostra o retorno financeiro
  do cliente e o custo de ele não comprar.
- **Serve à Horus para:** montar a oferta de sistema ou agente antes de pensar na implementação.
- **Link:** https://mcpmarket.com/tools/skills/100m-offers-framework-1
- **Selo:** citado uma vez (o membro diz ter fechado um projeto com ela) · **visto em:** IA Business 2, 30/11/2026.
- **Nota:** a casa já tem `_conselho/mentes/alex-hormozi.md` e a `/reuniao`. Se testar, é como segunda opinião da
  oferta, e a doutrina de `_memoria/comercial.md` vence.

## Listas de lead e dados

### Dados abertos de CNPJ da Receita
- **O que é:** o dump público de CNPJs, filtrável por situação ativa, município e CNAE. Dá para ler o arquivo em fluxo,
  sem salvar o zip inteiro (que estoura a memória).
- **Serve à Horus para:** lista de empresas por nicho e cidade (médico, dentista, escola) para a prospecção.
- **Link:** https://dados-abertos-rf-cnpj.casadosdados.com.br/ · https://opencnpj.org/#datasets/receita
- **Selo:** citado uma vez · **visto em:** IA Business 5, 01/12/2026.
- **Nota:** a casa já consulta CNPJ pelo `ferramentas/mcp-prospeccao/`. O dump serve para lista em massa, não para
  conferir um lead.

### google-maps-scraper
- **O que é:** raspador open source do Google Maps.
- **Serve à Horus para:** lista de negócios locais por categoria e bairro.
- **Link:** https://github.com/gosom/google-maps-scraper
- **Selo:** citado uma vez · **visto em:** IA Business 5, 01/12/2026.
- **Nota:** a casa já tem `ferramentas/maps-local/` e o Farejador. Só vale olhar se o nosso travar ou ficar lento.

### Biblioteca de Anúncios da Meta (mineração de oferta)
- **O que é:** raspar anúncios ativos para estudar oferta e criativo. Membros usam Apify ou Playwright pelo Claude.
- **Serve à Horus para:** pesquisa de criativo e oferta de concorrente do cliente.
- **Selo:** citado por mais de um membro · **visto em:** IA Business 1 e 2, 24 e 25/11/2026.
- **Nota:** a Meta bloqueia busca automatizada em massa, e a API oficial da biblioteca no Brasil só cobre anúncio
  político e social. Ir no manual ou em lote pequeno.

## Claude Code e agentes

### Gemini CLI (ou Codex) como revisor do Claude
- **O que é:** terminal dividido com o Claude de um lado e o Gemini CLI do outro; o Claude lidera e o outro revisa cada
  entrega e devolve crítica. Variante: o próprio Claude chama Codex, Gemini ou Agy quando precisa.
- **Serve à Horus para:** revisão adversarial de código de site e sistema, e economia de cota do Claude.
- **Selo:** recomendado por mais de um membro · **visto em:** IA Business 1 e 3, 25/11/2026.
- **Nota:** a casa já tem o `AGENTS.md` para Codex e Agy. Ver `fluxos-com-agentes.md`.

### Orca (orquestrador)
- **O que é:** orquestrador que delega para o Claude Code aproveitando o harness dele, em vez de reimplementar o agente.
- **Serve à Horus para:** rodar várias frentes de desenvolvimento em paralelo com interface própria.
- **Selo:** citado por mais de um membro · **visto em:** IA Business 1, 25/11/2026.

### Hermes, Grokbot, OpenBot, OpenClaw (agentes autônomos)
- **O que é:** agentes que rodam sozinhos por horas (ex.: inspecionar sites de clientes, abrir cards num kanban e
  delegar a correção), sem precisar de chat aberto.
- **Serve à Horus para:** talvez manutenção dos sites e sistemas de cliente no futuro.
- **Selo:** citado por mais de um membro · **visto em:** IA Business 1, 2 e 5, 25/11 a 30/11/2026.
- **Nota:** 🔴 membros usam o Grokbot para **prospectar sozinho**. Isso bate de frente com a regra da casa: a mensagem
  de prospecção é do Marcelo, escrita e enviada por ele. Não adotar para abordagem. Em 03/12 voltou a ser indicado
  para lead frio; a regra da casa continua valendo.

### Skill Handoff
- **O que é:** skill que resume a conversa, limpa o contexto e abre uma nova já com o resumo.
- **Serve à Horus para:** sessões longas de site sem perder o fio.
- **Selo:** citado uma vez · **visto em:** IA Business 1, 25/11/2026.

### Claude Agent SDK para painel próprio
- **O que é:** um membro montou uma tela própria com o Agent SDK que chama Codex, Antigravity, terminal e prévia de
  vídeo e imagem.
- **Serve à Horus para:** nada por agora; ideia guardada.
- **Selo:** citado uma vez · **visto em:** IA Business 3, 25/11/2026.

### gbrain
- **O que é:** alternativa ao Obsidian para base de conhecimento lida por agente.
- **Selo:** citado uma vez, sem detalhe · **visto em:** IA Business 4, 01/12/2026.

## Design e referência

### Referência de página virando `design.md`
- **O que é:** extensão de navegador (produto de um membro) que tira print da página inteira em computador e celular e
  gera um `design.md` com cores, fontes, espaçamento e componentes. Na criação, a IA lê o arquivo em vez de print solto.
- **Serve à Horus para:** a ideia, não o produto: a `/estudar-site` poderia sair também com um `design.md` por
  referência em `referencias/sites/`.
- **Selo:** citado uma vez · **visto em:** IA Business 1 e 2, 27/11/2026.

## Vídeo e mídia

### Esteira de vídeo pelo Claude
- **O que é:** Hyperframes, skills de motion, ffmpeg e Python para montar vídeo animado; repositórios do GitHub que
  põem efeito sonoro pelo Claude; WAN 14B rodando local para animar imagem; o Claude só "assiste" vídeo com skill.
- **Serve à Horus para:** vídeo de conteúdo da Horus e de cliente (cross-ref `_memoria/conteudo/`).
- **Selo:** citado por mais de um membro · **visto em:** IA Business 1 e 2, 25 a 28/11/2026.
- **Atualização (03/12):** para animar no estilo de um site, mandar ao Claude o link e a referência do efeito e
  ajustar depois a mão; Playwright dá ao Claude a "visão" da página. Membros usam a skill de Remotion com voz clonada
  (ElevenLabs ou similar) e imagens que o próprio Claude gera no Gemini. Selo: citado por mais de um membro · visto
  em: IA Business 1 e 5, 02 e 03/12/2026.

### Geração de imagem e vídeo: custo
- **O que é:** Higgsfield é bom em marketing (MCP e CLI funcionam, Seedance para vídeo imobiliário) mas caro;
  Midjourney (sem limite de crédito) mais Freepik sai mais barato e com melhor fidelidade; ElevenLabs é a voz mais
  citada; Modal dá cerca de US$ 30 por mês de GPU grátis para renderizar.
- **Serve à Horus para:** decidir assinatura de imagem e vídeo quando o volume de post pedir.
- **Selo:** citado por mais de um membro · **visto em:** IA Business 2, 27 a 29/11/2026.
- **Nota:** preço e plano mudam rápido; conferir no site antes de assinar.

## Automação

### WhatsApp de pedido e de loja
- **O que é:** Z-API citada para mandar saudação automática e aviso de pedido saiu; agente de atendimento montado com as
  respostas frequentes do negócio, API de WhatsApp numa VPS e pedido caindo no painel.
- **Serve à Horus para:** o serviço de CRM + WhatsApp (cross-ref `../network/servico-crm-whatsapp.md`).
- **Selo:** citado por mais de um membro · **visto em:** IA Business 2, 25 e 27/11/2026.
- **Atualização (03/12):** para atendimento de pequeno negócio (caso de barbearia), a rede diz que a API oficial não
  exige verificação, só quem vira provedor (tech provider); caminho citado é BM verificada ligada a um CRM. Usar o
  número junto do app (coexistência) pede CRM ou provedor. API não oficial só para volume baixo (cerca de 20 leads por
  dia). Provedores citados: Zernio (WhatsApp e Instagram, duas contas grátis), Stevo (pago) e Waha como conector.
  Selo: recomendado por mais de um membro · visto em: IA Business 1 e 2, 02 e 03/12/2026. Conferir as regras da Meta
  antes de vender.

### Banco e hospedagem de CRM próprio
- **O que é:** quem montou CRM inteiro no Supabase achou caro manter em escala e recomenda Postgres na própria VPS;
  outros usam Neon. Para página e front, Vercel e Netlify grátis.
- **Serve à Horus para:** decidir onde fica o banco do serviço de CRM antes de fechar preço de mensalidade.
- **Selo:** citado por mais de um membro · **visto em:** IA Business 5, 02 e 03/12/2026.
- **Nota:** cross-ref `../network/hospedagem-sistemas.md`.

### Nota fiscal dentro de sistema
- **O que é:** sistema que emite NFS-e integra um gateway fiscal (Focus NFe citado): contrata o serviço e liga por API.
- **Serve à Horus para:** sistema de gestão que substitui vários softwares do cliente, onde a nota costuma ser o que
  ele não larga.
- **Selo:** citado uma vez · **visto em:** IA Business 5, 03/12/2026.

### Postagem automática do Instagram
- **O que é:** automação que pega os arquivos de uma pasta do Drive, escreve a legenda e agenda a semana.
- **Serve à Horus para:** comparar com `ferramentas/social/`.
- **Selo:** citado uma vez · **visto em:** IA Business 2, 29/11/2026.

### VPS Hostinger para agente
- **O que é:** VPS de entrada (cerca de R$ 70) aguenta agente leve e n8n; vídeo pede servidor dedicado.
- **Selo:** citado uma vez · **visto em:** IA Business 2, 27/11/2026.
- **Nota:** cross-ref `../network/hospedagem-sistemas.md`.
