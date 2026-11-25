# Card: Social media e carrossel (como a rede vende, cobra e produz com IA)

> **Fonte:** grupos de network do Marcelo, via Q&A do NotebookLM. **Gravado:** 23/11/2026, a partir de quatro respostas
> coladas pelo Marcelo (carrossel como serviço; se a rede vende social media; como oferecer e fazer post estratégico; como
> usar IA em social media, carrossel e Reels).
> **Confiança: MÉDIA** para empacotamento, escopo em contrato e faixas de preço (relatos de membros, dispersão grande, sem
> dizer quantos fecharam em cada faixa). **BAIXA** para os casos de resultado (o dos relógios é um relato só).
> ⚠️ Referência, **não meta e não promessa**. Nada aqui vai para peça de cliente.
> Cross-ref: `pacotes-e-precos-2026-10.md`, `alinhamento-visual-com-cliente.md`, `recorrencia-e-pos-venda.md`,
> `contrato-e-garantia.md`, `_memoria/conteudo/` (a doutrina de post da casa), skill `/carrossel`.

---

## 1. A tese: ninguém compra "post"

- O dono não compra número de posts. Compra **credibilidade, ser encontrado e cliente novo**. "Vendo posts para redes
  sociais" gera rejeição.
- O argumento que a rede usa: quem pesquisa a empresa antes de comprar e acha o **perfil parado ou amador desiste** e vai
  pro concorrente. O Instagram é **validação de credibilidade**, não venda direta automática.
- Bate com o estudo da casa para arquiteta (`clientes/_prototipos/debora-reis/estrategia-visibilidade.md` §4): o feed
  convence quem chegou por indicação ou pelo Google; o Reels alarga quem vê.

## 2. Como a rede empacota

| Formato | Como é |
|---|---|
| **Combo de presença** (o mais comum) | Site + Google Meu Negócio + carrosséis. O cliente sente que recebeu "a empresa inteira na internet" |
| **Setup com 6 a 9 posts** | Feed inicial de 9 posts pra "arrumar a casa" no primeiro mês, sem prender o cliente numa mensalidade pesada |
| **Site barato como porta, conteúdo como recorrência** | Entrega o site e logo depois oferece a gestão de carrossel e criativo |
| **Recorrência de conteúdo** | Número fechado por semana (o padrão citado: 3 posts ou carrosséis por semana, com calendário editorial) |
| **Gerador de carrossel pro cliente** | Em vez de fazer o post, entrega uma ferramenta (templates, painel com Claude ou Canva) pra recepção ou equipe gerar e aprovar os próprios posts |
| **Três planos** | 30% a 35% de diferença entre um e outro, com o do meio como o melhor custo-benefício |

## 3. Quanto cobram

**No setup (entrega única):**

| O que entra | Faixa relatada |
|---|---|
| Fotos com IA + carrosséis + site ou painel simples | R$ 1.000 a 1.500 |
| Site + Google Meu Negócio + 9 carrosséis (50% na assinatura, 50% na entrega) | R$ 1.500 |
| Site + Google Meu Negócio + 1 mês de redes | R$ 2.000 a 3.000 |
| Caso relatado: site que sairia por R$ 1.500 fechou por R$ 3.000 com Google e o primeiro mês de carrossel | R$ 3.000 |
| Pacotes de implantação em geral (site, Instagram, primeiros conteúdos) | R$ 2.000 a 4.000 |

**Mensal, só conteúdo:**

| Escopo | Faixa relatada |
|---|---|
| Básico: posts semanais de carrossel ou imagem | R$ 500 a 700 |
| Mais frequência (3 a 5 posts por semana) + relatório | R$ 800 a 1.200 |
| Faixa geral do mercado citada no grupo | R$ 600 a 5.000, conforme volume e porte |

**Mensal, integrado (conteúdo + tráfego, site, CRM):** R$ 800 (Meta Ads + Instagram, contrato de 6 meses, estética
automotiva) · R$ 1.000 a 1.200 (tráfego + 3 posts por semana; ou site + CRM + social + tráfego depois de setup de
R$ 2.500) · R$ 1.500 (tráfego Meta e Google + criativos + site + CRM + IA de atendimento; ou site, Google, redes e
agenda) · R$ 2.000 a 4.500 (empresa maior, B2B ou exterior).

## 4. Escopo em contrato (o que evita virar refém)

- Quantidade exata de posts, Reels e stories por semana ou mês.
- Prazo de envio das artes.
- **Limite de rodadas de alteração.**
- Gravação presencial: se tem ou não.
- Sem isso, a mensalidade fixa vira entrega sem fim. Mesma regra do `contrato-e-garantia.md` (1 a 2 rodadas, lista única).

## 5. Como fazem o post estratégico

- **Capa decide:** genérica ou institucional, o usuário passa direto. Gente com expressão, contraste forte e título que
  quebra o padrão ou mostra um problema que o cliente ainda não viu.
- **Miolo:** a dor ou o medo real do público, pouco texto por slide, cada slide puxando o próximo.
- **Último slide:** pedido concreto (orçamento no link, WhatsApp, ou "comente X" com automação no Direct). Pedir só
  curtida, não.
- **Mistura de formatos:** carrossel pra aprofundar e mostrar autoridade; Reels de até 45 s pra alcançar gente nova
  (bastidor, prova, rosto do profissional); stories pra manter quem já segue.
- **Demonstração na reunião:** um carrossel pronto em 4:5 (1080×1350) com a cor e o logo do cliente "faz o olho brilhar".
  Na casa, demo só depois do interesse (`feedback_previa-depois-do-interesse`).

## 6. Como produzem com IA (a esteira da rede)

| Etapa | O que usam |
|---|---|
| Pauta e roteiro | Claude ou ChatGPT |
| Layout do carrossel | Claude gera o slide em HTML/CSS 4:5 e um script vira PNG (a rede usa `/carrossel` do MazyOS ou `/frontend-slides`); alguns têm painel local pra ver, trocar imagem e exportar |
| Visual sem cara de IA | 2 ou 3 carrosséis de referência (Pinterest) → a IA tira hierarquia, espaço, cor e fonte → design system |
| Imagem | Foto real do cliente, Unsplash, ChatGPT Image ou Higgsfield |
| Vídeo explicativo | Claude + Remotion (vídeo feito em código, React), Three.js pra 3D; roteiro de até 45 s; corte no ritmo da música lendo a onda do áudio |
| Cena realista | Google Flow (Veo), Higgsfield, Kling: clipes de 5 a 15 s encadeados na edição |
| Voz | ElevenLabs |
| Avatar | O criador se grava falando e a IA aplica o avatar por cima, pra boca e corpo baterem |
| Legenda | Script local do Claude que gera legenda animada; ou CapCut |
| Agendar e publicar | Postiz (aberto, na VPS) ou mLabs, pela API oficial da Meta |
| Captação | "Comente PALAVRA" + automação que manda o material no Direct |

## Onde a casa diverge (a doutrina da casa vence)

- **Higgsfield:** abandonado em 07/09/2026. Imagem = ChatGPT; vídeo curto = Google Flow. Não reinstalar.
- **"Comente PALAVRA":** a casa já tinha decidido não usar em post de cliente (`alinhamento-visual-com-cliente.md`).
  Fica como hipótese a testar, não como padrão.
- **IA nunca no objeto que o cliente vende:** projeto de arquiteta, rosto de profissional de saúde, carro da oficina. Foto
  real do cliente ou nada. Cliente regulado passa pelo compliance.
- **Gente feita no ChatGPT** vale no post da própria Horus (estilo V4), nunca com fala inventada nem em cliente sem ok.
- **A casa já tem metade da esteira:** `/carrossel` (HTML → PNG pelo Playwright), imagem no ChatGPT, Flow pro vídeo,
  `ferramentas/social/bin/agendar-post.mjs` e o Farejador pra publicar. O que falta medir é o **tempo por post**.

## O que muda para a Horus (23/11/2026)

- **Hoje a casa não vende post mensal.** O Instagram da Débora parou em 24/11/2026 (trabalho alto para R$ 350 por 8 posts,
  e o Antônio saiu). O Wagner Antunes recebeu "post de rede social eu não faço" em 23/11.
- **Quando voltar, o caminho mais seguro é o setup, não o mensal:** site + Google + 6 a 9 posts de lançamento, entrega
  única. A rede cobra de R$ 1.500 a 3.000 por esse combo; a Horus vende site + Google a R$ 1.500, então o conteúdo soma
  algo como **R$ 1.000 a 1.500** em cima (referência, a decidir pelo Marcelo).
- **Mensal só com o tempo medido.** A faixa básica da rede (R$ 500 a 700 por posts semanais) só se paga se o post levar
  em torno de 1 hora. Teste antes: montar 1 post no molde de projeto da Débora e cronometrar.
- **O "gerador pro cliente" casa com o perfeccionismo do Marcelo:** entrega os moldes e o cliente produz. É o "plano
  leve" pensado pro Wagner em 23/11.
- **Escopo amarrado sempre:** quantidade, prazo e uma rodada de ajuste, por escrito.
