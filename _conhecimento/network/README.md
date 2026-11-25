# `_conhecimento/network/` — o oráculo destilado

Cards de conhecimento extraídos dos **4 grupos de network** do Marcelo (comunidades de
freelancers e agências brasileiras que constroem sites, sistemas e automação com IA).

## Por que esta pasta existe

O NotebookLM do Marcelo é o oráculo **humano**: ele pergunta, lê a resposta, decide. Esta
pasta é o oráculo **do Horus OS**: eu leio arquivo direto (Read/Grep), fica versionado, e
vira doutrina que sobrevive entre conversas. Mesma matéria-prima, dois consumidores.

## Regras de uso

- 🔴 **Material privado de gente real.** Extrair o **princípio e o número**, nunca colar
  nome, @ ou frase literal de membro. Alguns grupos têm confidencialidade declarada.
- 🔴 **Nunca colar isso numa peça de cliente.** É régua interna de decisão, não conteúdo.
- 🔴 **Todo card tem selo de confiança.** Muito "ouro" de grupo é achismo ou benchmark
  importado sem calibração. Número de rede brasileira é mais confiável que número gringo
  traduzido, mas ainda assim é **referência, não meta**.
- Quando um card contradisser a doutrina da casa (`_memoria/`), **a doutrina da casa
  vence** e a contradição vira nota no card.

## Como um card entra aqui

Hoje, das duas formas:

1. **Q&A do NotebookLM** (foi assim que o primeiro card nasceu, 03/09/2026): o Marcelo
   pergunta lá, cola a resposta aqui, eu destilo.
2. **Pipeline de export `.txt`** ✅ **construído em 07/09/2026 — skill `/ingerir-network`:**
   você salva o export do WhatsApp em `dados/network/`, um script determinístico limpa e
   anonimiza (zero token), e um subagente por chunk destila em contexto isolado → só os
   cards voltam. O bruto **nunca** entra na conversa principal. É o caminho de lote (mensal);
   o Q&A do item 1 continua valendo para pergunta pontual.

## Cards

| Card | Assunto | Primeira gravação |
|---|---|---|
| `precificacao-sistemas-web.md` | Quanto cobrar por site, e-commerce, CRM, bot e manutenção; stack e travas legais | 03/09/2026 |
| `hospedagem-sistemas.md` | Onde/como a rede hospeda CRM: VPS (Hostinger/Contabo), Docker+Coolify multi-cliente, Vercel+Supabase, Frappe Cloud, SaaS de afiliado | 05/09/2026 |
| `cobranca-e-protecao-comercial.md` | Cliente que fecha verbal e some antes da entrada: por que trava, como destravar (voz, mini-call com o sócio, cartão) e como estruturar pagamento/contrato pra não tomar cano | 10/09/2026 |
| `abordagem-e-prospeccao.md` | O gancho que converte (Google + perda de cliente), os 3 modelos de mensagem, regras de ouro, aquecimento de chip e ferramentas de lista de lead | 12/09/2026 |
| `taxas-de-conversao.md` | Benchmarks de funil: volume frio × personalizado, quantas abordagens/dia, o canal que muda a conversão (ligação/presencial) | 12/09/2026 |
| `apresentacao-de-preco-e-objecao.md` | Ancoragem em 3 planos, desmembrar em fases, parcelamento, 3 perguntas de micro-compromisso, objeção "tá caro" e contraproposta sem baixar preço; prestador que trava no valor, entrada antes de trabalhar, filtro de orçamento no inbound (03/11) | 12/09 e 03/11/2026 |
| `recorrencia-e-pos-venda.md` | As 4 pontes pra virar mensalidade (tráfego, GMN, WhatsApp+CRM, suporte) e a régua de recompra (reativação, aniversário, avaliação, ciclo) | 12/09/2026 |
| `operacao-agencia-e-sociedade.md` | Divisão originação × produção, IA como chão de fábrica, como não virar gargalo, o que deu certo e o que quebrou em sociedades, erros ao escalar | 12/09/2026 |
| `objecao-ja-tem-alguem-fazendo.md` | Objeção "já tem alguém fazendo o site": testar se é migué, mandar prévia (com trava de gatekeeper), pivotar pra camada adjacente, reaproveitar estrutura sem torrar reputação | 15/09/2026 |
| `cold-message-processo.md` | O processo inteiro em etapas (preparar, abrir, qualificar leve, agendar com 2 horários e trava do sócio, R1 gravada com consentimento, gerir); qualificação profunda só na reunião; veredito dos 4 modelos da rede e o que não passa | 22/09/2026 |
| `servico-crm-whatsapp.md` | O serviço de CRM + WhatsApp inteiro: Pronto como base, o que falta (lista de espera, retorno de orçamento), VPS + Coolify, Coexistence, preço da Meta conferido (utilidade × marketing, atendimento cobrado a partir de 1º/10/2026), contrato, saída do cliente, LGPD e as lacunas | 29/09/2026 |
| `trafego-pago-cobranca-e-primeiro-cliente.md` | Tráfego pago: fee fixo como padrão (R$ 500 a 1.500, combo R$ 800 a 1.200), verba à parte, por que porcentagem não serve pra verba pequena, verba inicial R$ 500 a 1.000, as 5 táticas de primeiro cliente sem portfólio; custo por conversa R$ 20 a 40 e conversão 5 a 10% em serviço local (confiança baixa); valor antes do preço no criativo; medição simples (mensagem pronta + etiqueta/planilha, sem CAPI); contrato (3 a 6 meses, verba e conta do cliente); revisão paga não vale no começo; como explicar impulsionar x Gerenciador (com 3 correções) | 01/10/2026 |
| `agente-atendimento-clinica.md` | Agente de WhatsApp pra clínica: o que denuncia o robô, como humanizar (digitando, pausa variável, mensagens picadas, áudio espelhado, conversas reais da recepção), agenda com checagem no servidor, migrar de outro robô por Coexistence, preço de consultório solo (R$ 1.500 a 3.000 + R$ 400 a 800, mais aceito R$ 500 a 600), ligar aos poucos e 15 a 30 dias de ajuste, não anunciar nem negar que é IA, dores pós-entrega, cadência do retorno de orçamento (com o "jeitinho" de modelo que a casa não usa) | 03/10/2026 |
| `follow-up.md` | Follow-up que entrega valor em vez de cobrar: os 4 modelos (frio, prévia, quase fechado, sumiu depois do preço) com a leitura da casa, cadência de 5 a 12 contatos só pra quem já conversou, confirmação 1 dia e 2 horas antes da R1 | 05/10/2026 |
| `contrato-e-garantia.md` | Contrato de site e de mensalidade: CPF antes do CNPJ (e por que MEI não serve à Horus), entrada que não volta e rescisão por etapa, arrependimento de 7 dias, nunca expor o cliente, 1 a 2 rodadas com lista única, erro × pedido novo, garantia de 15 a 30 dias, fidelidade só com benefício real (implantação diluída) | 16/10/2026 |
| `pacotes-e-precos-2026-10.md` | Como a rede empacota: setup + mensalidade, três pacotes (presença essencial, captação, operação com IA) com faixas, avulsos, três planos, contrato separando implantação de mensalidade; desconto "Pix hoje + 5 indicações" vetado pela casa | 16/10/2026 |
| `alinhamento-visual-com-cliente.md` | Post de cliente: nunca "como você quer?" a seco; 2 ou 3 direções visuais ancoradas (imagem real, editorial, dor e solução) + 1 carrossel modelo antes do mês; leitura da casa (capas do mesmo post, cliente escolhe a moldura, sem "comente PALAVRA") | 07/11/2026 |
| `social-media-carrossel-e-ia.md` | Social media e carrossel: ninguém compra "post", compra credibilidade; combo site + Google + 6 a 9 posts (R$ 1.500 a 3.000), mensal básico R$ 500 a 700, escopo e rodadas em contrato, post estratégico (capa, dor, pedido), a esteira de IA da rede (HTML → PNG, Remotion, Flow, Postiz) e onde a casa diverge (Higgsfield, "comente PALAVRA", IA no objeto vendido) | 23/11/2026 |
| `segunda-mensagem-e-agendamento.md` | Depois do primeiro "oi": ler o "obrigado vou ajustar" como objeção de saída, descobrir volume e ticket sem interrogatório ("de cada 10..."), do primeiro contato à reunião em 3-6 trocas, preço só na call | 21/09/2026 |

## Ao destilar uma resposta (lição de 01/10/2026)

**Conferir se o número responde à pergunta feita.** O oráculo deu os mesmos "5 a 10% de conversão"
para prospecção fria e para cliente que chega pelo anúncio, e "R$ 0,035 por mensagem" (custo da API do
WhatsApp) quando a pergunta era custo do anúncio. Número que não responde à pergunta fica marcado no
card como tal, e a pergunta volta reformulada.
