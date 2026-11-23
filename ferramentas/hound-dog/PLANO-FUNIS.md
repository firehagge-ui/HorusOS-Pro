# Funis e Automações no Hounder: estudo e proposta (16/11/2026)

> Pedido do Marcelo (16/11): uma aba de funis visual, "meio n8n", com cartões que se arrastam e se ligam, onde cada
> funil mostra o que a gente entrega, o que manda, os próximos passos e os upsells, com as mensagens prontas dentro dos
> cartões. Talvez uma aba de automações. Pesquisar softwares de funil (Funnelytics e o blog inteiro), o n8n e o post do
> Reddit de quem vende automação em n8n.
>
> **Estado (16/11/2026): decidido "tudo como recomendado"** (Marcelo: "Pode mandar bala"). As 5 decisões da seção 6
> valem como escritas.
>
> **Passo 1 pronto em 16/11: o protótipo está no ar**, atrás do login da Vercel (traz o acordo e as mensagens da Débora):
> https://hounder-funis-prototipo-haggecelo-yahoocoms-projects.vercel.app · código e instruções em
> `ferramentas/hound-dog/prototipos/funis/` (`LEIAME.md`). Dois funis reais (Débora Reis, 29 cartões; Aquisição, 23) e a
> aba Automações com 18 automações. **Esperando o Marcelo mexer e dizer o que muda** (tarefa no Hounder). Só depois
> disso começa o passo 2 (a aba dentro do Hounder, com banco).
>
> **🔴 Funil não é mapa (Marcelo, 16/11/2026, manhã).** Ele olhou o protótipo e perguntou: "o que estamos fazendo é um canvas de
> acompanhamento de cliente ou um funil?". A definição dele: o funil responde cinco perguntas. Quantas oportunidades
> temos? Em qual etapa cada uma está? Quantas avançam de uma etapa pra outra? Onde estamos perdendo? Quanto estamos
> conseguindo vender? "Não é apenas acompanhar o que está sendo feito. É entender o negócio da Débora, a relação
> comercial e o potencial de receita que ainda existe." E ele gosta do canvas: "me ajuda a entender onde estamos com o
> cliente e para onde vamos". **Ficou assim, no protótipo desde a manhã de 16/11** (esta rodada estava datada 17/11 por
> engano; corrigido na rodada 3):
> - Cada funil tem duas visões. **Funil** (abre primeiro): barras por etapa, quantas avançam, onde se perde, quanto se
>   vende e as cinco perguntas respondidas. **Mapa**: o canvas de cartões, que é plano de conta e não funil.
> - **Um cliente tem dois funis.** O negócio dele (quem procura e vira projeto; na Débora é dele que saem os 10%) e a
>   conta (o que a Horus vende a ele: fechado, hipótese, recebido).
> - **Achado do funil da Horus** (49 oportunidades de 17/09 a 16/11, contando as 22 apagadas): 28 abordadas, 16
>   responderam, 5 marcaram reunião, 2 chegaram à proposta, 1 fechou sem cobrança. A maior perda é entre a resposta e
>   a reunião (11 de 16; 4 morreram na recepção), e 3 das 5 reuniões marcadas não aconteceram.
> - **Achado do funil da Débora:** nenhuma das cinco perguntas tem resposta. Falta contador de visitas, o formulário no
>   domínio, uma pergunta mensal a ela e o valor médio de um projeto.
> - **Pro passo 2 (Hounder):** motivo da perda em lista curta, valor em cada negócio, ficha apagada continua na conta,
>   e o funil do negócio do cliente como tabela própria (etapas com número por mês).
>
> **🟠 Rodada 3 (16/11/2026, tarde): o que o mercado já faz e o desenho proposto. Esperando o Marcelo (seção 7).**
> Ele perguntou se o mapa é funil, se isso já existe, como é o layout dos softwares de funil e onde ficam as automações.
> Resposta curta: são duas coisas com nome no mercado. **Funil** é o caminho com o número em cada passo (o exemplo dele,
> anúncio → página → comprar → upsell, é funil). **Mapa** é o plano de conta, com a escada de valor dentro. Nenhum
> produto junta funil, mapa vivo, envio e automação; quem chega perto usa dois (HighLevel + Funnelytics). O protótipo
> ganhou: lista de clientes à esquerda, números no topo, o funil desenhado como caminho (jeito Funnelytics) e cartões
> vivos no mapa (posts cinza até existirem, mensagem com Enviar em dois cliques, automação "quando... então...").
> **Achado que muda a ordem:** o acordo é 10% de cada projeto que vier pelo site; sem medir de onde vem cada contato,
> não há como cobrar. As 4 decisões estão na seção 7 e na tarefa c6b5faa6 do Hounder.
> A proposta de 15/11 (`PROPOSTA-FLUXO.md`, aba "Fluxo" dentro de Leads) ficou superada pela decisão de 16/11.
>
> **🟢 Rodada 4 (16/11/2026, fim da tarde): está no Hounder.** A resposta dele às 4 decisões veio como direção nova:
> "colocar essas informações de site, tráfego e etc em uma área própria por cliente que estamos acompanhando, com
> painéis gráficos" e deixar "o mapa/funil próprio para vermos automações ligadas, criar automações, ver o plano geral,
> criar funis visuais onde podemos ver onde vai entrar down-sells, upsells e etc, como um funil canvas mas funcional e
> interativo". "Como a operação de Débora ainda não começou oficialmente, não monte o dashboard de Débora agora." Ícones
> como na Funnelytics (Google Maps, marcas), e "se algo for ativado deixe marcado visualmente; se há algo rodando
> também". "Se gostar pode aplicar imediatamente e já levantar no Hounder." **Feito no mesmo dia** (seção 8): tela
> Funis no Hounder (`#/funis`, abas Mapas e Automações), tabela `funis` (migração 023), os dois mapas no banco,
> ícones de marca, estado ao vivo, oferta com saída "comprou / não comprou", modelo "Funil de vendas", Enviar com
> confirmação, ferramentas `hd_funis` e `hd_salvar_funil`. O painel de números por cliente virou tarefa própria,
> presa ao contrato da Débora. Tarefa aberta: "Usar a tela Funis no Hounder e dizer o que muda" (c6b5faa6, 18/11).
>
> **O que mudou em relação a esta proposta ao construir:**
> - **A linha se pinta sozinha.** Cheia = já aconteceu ou anda sozinho. Tracejada = depende de alguém. Laranja = leva a
>   um cartão na vez do Marcelo. Na seção 5 a regra era "cheia = o sistema faz"; num funil de cliente quase tudo
>   depende de gente, e o mapa ficava todo tracejado sem mostrar onde a gente está.
> - **Os números são uma foto de 16/11**, não ao vivo. Ao vivo é do passo 2.
> - **O que a foto mostrou e vale decisão:** 18 mensagens em rascunho esperando aprovação, último envio em 04/11,
>   nenhuma reunião marcada, 107 tarefas abertas com 55 atrasadas, nenhum agente ativo. No funil da Débora, 4 cartões
>   estão na vez do Marcelo e o contrato sem assinatura segura a primeira mensalidade.

---

## 1. Funil e automação: a diferença

- **Funil** é o caminho da pessoa. São as etapas, o que ela recebe em cada uma e o que a Horus ganha no fim.
  Exemplo: a Débora fechou → recebeu o site → recebeu o Google → recebe o Instagram → indica uma amiga.
- **Automação** é quem empurra a pessoa de uma etapa pra outra sem ninguém da Horus mexer.
  Exemplo: o lead ficou 3 dias calado → o Farejador deixa o follow-up pronto no 4º dia.

O funil é o mapa e a automação é o motor de alguns trechos dele. Os dois cabem na mesma tela: cada cartão é uma etapa, e
o cartão que anda sozinho ganha um raio. É o que o Kommo faz no "Funil de Vendas Digital", com as automações penduradas
embaixo de cada estágio, e o GoHighLevel, em que a mudança de estágio dispara o workflow. A ideia do Marcelo, as
"automações vinculadas no funil", é o desenho dos CRMs que fazem isso bem.

## 2. O que a Funnelytics ensina (57 artigos do blog + páginas do produto, lidos em 16/11)

**O que eles vendem:** três camadas sobre o mesmo canvas.
1. **Map** (US$ 39/mês): canvas de arrastar e ligar, com mais de 40 tipos de cartão (anúncio, página, e-mail, ligação,
   checkout, oferta) e mais de 100 modelos prontos. Notas, checklists e imagens ficam dentro do canvas.
2. **Forecast**: o dono digita verba, cliques e conversão, e cada cartão mostra quantos leads, vendas e quanto dinheiro.
   Traz três cenários: conservador, esperado e melhor caso.
3. **Performance** (US$ 129 a 349/mês): o número real entra em cada cartão e mostra onde a pessoa cai fora ("Checkout
   perdendo 24% dos compradores").

**As 6 lições que servem pra Horus:**
1. **O Map é vendido pra agência fechar venda e segurar cliente.** O título da página é "Mapeie o funil do seu cliente
   em minutos". Em outro trecho: "o cliente renova quando consegue ver o trabalho; o mapa vira a conversa recorrente".
   Um depoimento diz "fechei três contratos ontem, o pessoal ama os mapas". O funil da Débora serve à Horus e serve de
   peça de venda.
2. **O funil de vendas para na venda, e é aí que ele falha.** O artigo "Sales funnel vs customer journey" lista as
   limitações: não cuida do pós-venda, é linear demais e é vendedor demais. A jornada completa tem 5 fases: descoberta,
   consideração, decisão, retenção e indicação. Fidelização, recorrência, upsell, indicação e suporte moram nas duas
   últimas.
3. **Todo funil complexo se monta com 6 peças** ("The 6 Essential Funnels"): isca gratuita, questionário que separa o
   lead, venda de entrada com upsell e downsell, mini-aula, webinar e aplicação com ligação (alto valor). A aplicação é
   a peça da Horus: perguntas que qualificam e depois a reunião.
4. **A página de "obrigado" é o momento mais quente** ("80/20 of course funnels"): quem acabou de dizer sim compra a
   oferta seguinte. Para a Horus, a próxima oferta entra logo depois de uma entrega elogiada, nunca meses depois.
5. **Linha cheia e linha tracejada** (central de ajuda): a cheia liga um passo ao seguinte na mesma visita e a
   tracejada marca quem voltou dias depois. Na Horus, a linha cheia vira "o sistema faz sozinho" e a tracejada vira
   "depende de alguém ou de esperar".
6. **Número em cada cartão.** O Hounder já sabe quantos leads estão em cada estágio. O cartão mostra o número real.
   Previsão só aparece marcada como previsão, nunca como promessa ao cliente (integridade e manual de tráfego).

**O que não serve:** uns 25 dos 57 artigos são sobre loja Shopify (LTV, ROAS, calculadoras) e comparativos com a
concorrência. O script que rastreia visita no site também fica de fora: a Horus vende pra dono local por WhatsApp, e o
funil dela roda no Hounder.

## 3. O n8n e o post do Reddit

**O que é o n8n:** um montador de automações em blocos ligados (gatilho → passos → ações), com centenas de integrações
prontas. A versão instalada no próprio servidor é grátis. Na nuvem, o Starter custa € 20/mês (2.500 execuções) e o Pro
€ 50/mês (10.000).

**A licença** (texto oficial no GitHub do n8n): "você pode usar ou modificar o software só para fins internos do seu
negócio". A central de suporte deles diz que hospedar os fluxos e as senhas dos clientes no seu n8n pede licença paga, e
que ajudar o cliente a montar o n8n dele não pede. Botar o n8n dentro do Hounder e vender isso ao cliente cai na licença
paga.

**O post do Reddit** (r/n8n, 10/03/2026, 547 votos, 173 comentários): um iniciante cobrou US$ 500 de uma livraria pra
montar um atendente de IA no WhatsApp. O sistema transcreve áudio, lê comprovante de transferência pela foto, acha o livro
e o preço no banco e anota o pedido com nome e endereço.
- **Custo de manter:** US$ 25/mês de Supabase + uns US$ 100/ano de servidor + o uso da OpenAI.
- **WhatsApp:** pela Evolution API, que não é oficial e tem risco de bloqueio do número. É o mesmo risco do Baileys do
  Farejador.
- **Como achou o cliente:** "procurando negócio local e chegando com a solução de um problema real". É a doutrina da casa.
- **Como ele montou:** perguntou ao dono as 10 perguntas que mais chegam e fez cada parte separada (busca, pedido,
  áudio e foto) antes de juntar.
- **Preço, pelo comentário mais útil:** horas que o sistema economiza × salário de um assistente. Ele sugere US$ 1.000 de
  implantação + US$ 600/mês. Nos comentários, todo mundo diz que US$ 500 foi pouco.
- Um comentário diz que com Claude Code ou Codex sairia "100 vezes mais rápido".

**Opinião: não puxar o n8n pro Hounder.**
1. O Farejador já é o n8n da Horus. Ele roda as rotinas, chama o Claude pela assinatura e fala pelo WhatsApp. Passar
   tudo pro n8n é reescrever o que funciona pra ganhar só a tela, e a tela a gente faz.
2. A força do n8n são as centenas de integrações com SaaS (Google Sheets, HubSpot, Stripe). As automações da Horus usam
   Claude, WhatsApp e Supabase, e essas a casa já tem.
3. Seria mais um servidor ligado e mais uma conta, e a licença trava o dia em que isso for vendido.

**Onde o n8n entra:** como ferramenta de entrega, no dia em que um cliente precisar de automação ligada a sistemas de
terceiros (planilha, ERP, Clinicorp) e quiser ver e mexer no fluxo sem depender da Horus. O fluxo roda no n8n dele, na
conta dele. Antes disso, o atendente de IA vendável é o Icarus. O post do Reddit vai pro catálogo como prova de que dono
local paga por isso, junto com a régua de preço.

## 4. As automações que já existem (e ninguém vê)

Contadas no código do Farejador em 16/11 (`farejador/index.mjs`, `midia.mjs`, `followup.mjs`):

| Automação | Quando roda | O que faz |
|---|---|---|
| Fila de tarefas | a cada 10 s | pega o próximo pedido (investigar, triar, buscar no Maps, proposta) e roda |
| Envio do Disparos | a cada 30 s | manda o aprovado na hora marcada, até 10 por dia, com 4 a 7 min entre um e outro |
| Follow-up programado | a cada 10 min | acha o lead parado há 3 dias e deixa o follow-up pronto pro 4º dia |
| Lembrete de agenda | a cada 1 min | avisa o Marcelo no WhatsApp antes da reunião |
| Resumo das 8h | todo dia | atrasadas e tarefas do dia no WhatsApp |
| Leitura do WhatsApp | a cada mensagem | grava a conversa na ficha e o Claude lê o momento do lead |
| Agentes de prospecção | por lead | preparam a próxima mensagem pra aprovar na Mesa |
| Tarefa que se repete | ao marcar feita | o banco cria a próxima (migração 020) |
| Mídia: métricas, caixa, triagem, publicar, token | agenda própria (`social_rotinas`) | coleta números do Instagram e publica o agendado; semana e pauta desligadas |
| Instagram (sem o Mídia) | a cada 30 min | coleta o perfil |

São umas 15 automações rodando. Nenhuma tem tela que diga se rodou, quando roda de novo, se deu erro ou quanto
gastou. O loop de follow-up de 03-04/10 comeu o limite da assinatura sem ninguém ver (memória "Farejador come o limite").
**Por isso a aba de automações vale:** ela resolve um problema que já aconteceu.

## 5. A proposta

**Um lugar novo, "Funis", no grupo Clientes, com duas abas:** Funis e Automações. São duas abas num lugar só, no padrão
do Buscar e do WhatsApp, pro menu não voltar a encher (pedido de 13/11).

**Aba Funis: o canvas.**
- Cartões de 5 tipos:
  - **Etapa**: alguém da Horus faz.
  - **Automação** (raio): ligada a uma automação real, mostra se está ligada e quando rodou.
  - **Mensagem**: o rascunho de verdade, puxado do Disparos ou da ficha, e o texto abre dentro do cartão.
  - **Decisão**: o que espera o Marcelo, ligada à tarefa do Hounder.
  - **Oferta**: upsell ou próximo serviço, com valor, e "hipótese" escrito quando não foi oferecido ainda.
- Linha cheia = anda sozinho. Linha tracejada = depende de alguém ou de esperar.
- Cada cartão mostra o número real do Hounder (quantos leads estão ali, quanto dinheiro).
- O funil fica salvo no banco (tabela `funis`, com cartões e ligações). Uma ferramenta nova no MCP (`hd_salvar_funil`)
  deixa a gente conversar no chat e o funil aparecer no Hounder. O Marcelo arrasta, edita e liga na tela.

**4 modelos no lugar de 14.** Fidelização, recorrência, upsell, cross-sell, downsell, indicação e suporte pós-venda são
ramos do mesmo funil, o do cliente depois do sim. Sobram 4:

| Modelo | Pra quem | Caso real hoje |
|---|---|---|
| **Aquisição** | lead frio até o sim | a esteira: Buscar → triagem → investigar → abertura → follow-up → Caixa → R1 → proposta |
| **Recuperação** | quem esfriou | Aion (revisão 01/12), MB Barbearia (reabrir 14/12), Paralela Film |
| **Cliente** | do sim em diante: entrega, recorrência, upsell, indicação | Débora Reis |
| **Campanha do cliente** | o funil que a Horus monta pro cliente vender (sazonal, e-commerce, educacional) | nenhum ainda: vira serviço vendável, como a Funnelytics vende o Map pra agência |

Funil do Instagram da Horus entra como Aquisição com outra porta de entrada. Os outros modelos nascem quando aparecer o
caso.

**Exemplo: o funil da Débora, com o que existe hoje** (dossiê de 12/11):
Fechou de boca (04/11) ✅ → Site no ar (07/11) ✅ → Google arrumado (10/11) ✅ → Avaliações (13, conferir todo dia 10,
⚡ tarefa que se repete) → Conversão do site, rodada 1 (decisão do Marcelo) → Contrato assinado (falta CAU, Pix,
endereço) → Instagram, 8 posts a R$ 350 (decisão: 2 ou 7 posts) → 10% de cada projeto que vier pelo site → ofertas
seguintes marcadas como hipótese. Cada cartão leva a mensagem que já está na ficha dela.

**Aba Automações:** a lista da seção 4 em cartões, cada um com o que dispara, a última vez que rodou, a próxima, o último
erro, quantas vezes chamou o Claude na semana e um botão de liga e desliga. A lógica de cada automação continua no código.
Pra mudar uma, o Marcelo conversa comigo e o cartão atualiza.

**Técnica:** o canvas usa a biblioteca **Drawflow 0.0.60** (licença MIT, JavaScript puro, sem dependência e sem build).
Encaixa no Hounder, que é HTML e JS sem build. A última versão saiu em 03/09/2024 e só uma pessoa mantém, então o arquivo
fica copiado dentro do `app/` e não depende de CDN. A alternativa é um canvas próprio em SVG, com mais controle e uns
dois dias a mais.

**Ordem de construção:**
1. **Protótipo** (meio dia): o funil da Débora e o de Aquisição num canvas, publicado na Vercel, com cartões que se
   arrastam, pro Marcelo mexer e dizer se é isso. Ainda sem banco.
2. **Aba Funis no Hounder**: banco, `hd_salvar_funil`, os 4 modelos, número real em cada cartão.
3. **Aba Automações**: cada rotina do Farejador grava a última execução e o erro numa tabela, e a tela mostra e liga e
   desliga.
4. **Depois, se fizer sentido:** um link só de leitura pro cliente ver o plano dele, sem as notas internas e sem as
   hipóteses de upsell. É a lição 1 da Funnelytics.

## 6. Decisões do Marcelo (também na tarefa do Hounder)

1. **Um lugar "Funis" com duas abas** (Funis e Automações), no grupo Clientes. Recomendo: sim, pra não encher o menu.
2. **Começar pelo protótipo** do funil da Débora e do de Aquisição na Vercel, antes de mexer no Hounder. Recomendo: sim,
   porque meio dia de protótipo evita uma semana construindo a tela errada.
3. **4 modelos** (Aquisição, Recuperação, Cliente, Campanha do cliente). Os outros 10 viram ramos ou nascem quando
   aparecer o caso. Recomendo: sim.
4. **n8n fora do Hounder.** Entra só como ferramenta de entrega, quando um cliente pedir automação com sistema de
   terceiros. Recomendo: sim, pelos três motivos da seção 3.
5. **Automações, fase 1:** ver tudo e ligar e desligar. A lógica muda pelo chat comigo. Recomendo: sim.

**Respostas possíveis:** "tudo como recomendado", o número que muda, ou "não". **O que fazer em cada uma:**
- **Tudo como recomendado:** montar o passo 1 da ordem de construção (protótipo), publicar na Vercel, mandar o link e
  gravar a decisão aqui.
- **Mudou o 1:** pôr as duas abas onde ele disser.
- **Mudou o 2:** ir direto pra aba no Hounder.
- **Mudou o 3:** montar os modelos que ele listar.
- **Mudou o 4:** estudar o n8n instalado no PC (sem nuvem) ligado ao Supabase, e levar a pergunta da licença pro
  license@n8n.io antes de qualquer venda.
- **Mudou o 5:** desenhar a edição do agendamento na própria tela.

## 7. Rodada 3: o que já existe e o desenho do Hounder (16/11/2026, tarde)

**O pedido.** Ele tem duas ideias e acha que não são uma só. (1) Um mapa do cliente: onde ele está, pra onde a gente
leva, as oportunidades, os valores, as mensagens prontas perto da próxima etapa com um botão que envia, os links, e os
carrosséis aparecendo no cartão (cinza enquanto não existem; clicar abre e mexe no original). (2) O funil do negócio do
cliente: quantos visitam o site, de onde vieram, quantos chamaram, quantos viraram cliente; ligado ao site e ao tráfego,
pra decidir melhor e mostrar à Débora. Automação "quando acontece X, dispara Y" ele acha legal, mas não sabe onde fica.
Perguntou se isso existe, que nome tem, como é o layout dos softwares de funil, e se o mapa e o funil ficam juntos ou
separados. O ChatGPT disse a ele que a Funnelytics é o mais próximo e que dá pra pôr automação dentro.

**Os nomes.**
- **Funil de vendas** é o caminho com o número em cada passo. O exemplo dele (anúncio → página → comprar → upsell →
  compra final) é funil. Desenhar esse caminho chama "mapear o funil" ou "mapa da jornada do cliente".
- **Plano de conta** (account plan, ou success plan no sucesso do cliente) é o mapa da Débora: o que já entregamos, o
  que vem, o que ela ainda não comprou. Dentro dele mora a **escada de valor** (value ladder, do Russell Brunson: cada
  oferta leva à próxima, maior) e o **mapa de oportunidades** (whitespace: o que o cliente tem contra o que poderia ter).
- **Relatório de cliente** é o painel com os números que a agência mostra todo mês.
- **Fluxo de automação** é o "quando X, faz Y" do n8n, do HighLevel e do Klaviyo.

**O que o mercado faz (lido em 16/11; fotos das telas na conversa):**

| Quem | O que faz | O que a gente pega |
|---|---|---|
| Funnelytics | Desenha o caminho e põe o número real em cada passo, com "onde vaza" em vermelho ("Checkout perdendo 24%"). Não manda mensagem: avisa outra ferramenta por Zapier ou webhook. Map US$ 39, Performance US$ 129, Business US$ 349 por mês (este integra HighLevel e HubSpot). | O número em cima do desenho e a pior passagem marcada. |
| HighLevel | Cada cliente da agência é uma "subconta" com funil de páginas, CRM, quadro de oportunidades com valor, automações e o relatório de onde veio cada lead. Menu à esquerda. Modelo pronto que se copia pro cliente novo ("snapshot"). US$ 97 por mês (até 3 clientes) ou US$ 297 (ilimitado); 2 a 4 semanas pra montar cada cliente. | A lista à esquerda, o mesmo modelo em todo cliente e o "de onde veio cada lead". |
| Klaviyo (fluxos) | Cada cartão do fluxo mostra os números da mensagem (abertura, clique, pedido) e o estado. Tem o modo "Manual": a automação prepara e a mensagem espera revisão até alguém mandar ou descartar. | Mensagem preparada sozinha que só sai com aprovação, igual à regra da casa. |
| ClickUp (quadros) | O cartão no quadro é a tarefa de verdade: mudou o estado, o cartão muda; dá pra editar ali. | O cartão vivo: post cinza até existir, clique abre o original. |
| ActiveCampaign | "Mapa de automações": mostra como as automações se ligam, com números de cada uma. | A aba Automações como lista geral. |
| Reportei (BR) | Relatório e painel por cliente (Instagram, Google Analytics, Google Ads, Perfil da Empresa, Meta Ads, Kommo e mais). Tem o Reportei Flux: calendário de posts com aprovação do cliente. | O relatório mensal da Débora. Ele não sabe o que acontece no WhatsApp nem quantos projetos fecharam: isso só o Hounder e a pergunta mensal sabem. |
| RD Station | O funil clássico brasileiro: visitantes → leads → oportunidades → vendas, com a taxa entre cada etapa. | As etapas do funil do negócio do cliente. |
| Gainsight, Planhat, Salesforce, DemandFarm | Plano de conta: objetivos, saúde do cliente, oportunidades e "whitespace". Em formulário e grade, não em canvas (categoria "Account Planning Tools" do Gartner). | O nome e a ideia do mapa de oportunidades. |
| Miro | Cartão do HubSpot no quadro só por Zapier, e não sincroniza. | Prova de que cartão vivo de CRM num canvas é raro. |

**Conclusão.** Nenhum produto junta funil com número, mapa vivo do cliente, envio de mensagem e automação. Quem chega
perto usa dois: HighLevel pra rodar e Funnelytics pra ver (por isso a Funnelytics integra com o HighLevel). O ChatGPT
acertou na Funnelytics como referência visual e errou na automação. O Hounder já tem o que alimenta o mapa (tarefas,
mensagens, posts, negócios); o que falta é medir o site do cliente.

**O desenho proposto (no protótipo desde a tarde de 16/11):**
1. **Lista de clientes à esquerda** (Clientes, A Horus), como a lista do n8n e do HighLevel. Bolinha laranja com quantos
   cartões estão na vez do Marcelo. Cliente novo nasce do modelo Cliente.
2. **Página do cliente:** nome, a troca **Funil | Mapa** e a faixa de números do topo, que aparece nas duas visões.
3. **Funil = o caminho com número em cada etapa:** de onde vem (Google, Instagram, indicação) → site → WhatsApp →
   reunião → proposta → projeto → 10% da Horus. A pior passagem fica vermelha quando tudo está medido (na Horus:
   de "Responderam" pra "Reunião", 31%). Embaixo, as cinco perguntas.
4. **Mapa = o plano da conta com cartões vivos.** O cartão de entrega mostra o número dele (site: visitas; Google: quem
   viu a ficha). O cartão de posts mostra um quadradinho por post, cinza até existir. O de mensagem tem Enviar: o
   primeiro clique abre o texto exato, o segundo manda pelo WhatsApp do Farejador. Nada sai num clique só. Links abrem o
   site e o esboço.
5. **Automação mora no mapa** como cartão "Quando... Então..." no passo em que dispara (ex.: "Quando alguém manda o
   formulário → ficha no Hounder e aviso no seu WhatsApp"). A aba Automações é a lista geral, com liga e desliga.
6. **Abas, não um embaixo do outro:** o mapa precisa da tela inteira; com o funil embaixo, a rolagem da página briga
   com o arrastar do mapa, e no celular vira armadilha. A faixa de números no topo resolve o "tudo num lugar só".

**O achado que muda a ordem.** O acordo é 10% de cada projeto que vier pelo site. Sem saber de onde veio cada contato,
não há como cobrar. Medir o site da Débora é a base da cobrança. A medição tem três peças:
contador de visitas (GoatCounter, recomendado em 11/11 e parado desde 12/11; conta dele, grátis, e conta também o clique
no WhatsApp por página), o formulário no domínio (espera a opinião dela) e a pergunta de todo dia 10 (contatos,
reuniões, propostas e projetos fechados, e de onde vieram).

**Decisões (rodada 3; também na tarefa c6b5faa6 do Hounder):**
1. **O desenho** como no protótipo (itens 1 a 6). Recomendo: sim, porque cada peça veio de quem já faz isso bem.
2. **A ordem:** primeiro a medição no site da Débora, depois a tela no Hounder. Recomendo: sim, porque sem medição o
   funil dela fica vazio em qualquer tela e os 10% não têm como ser contados.
3. **Automação:** sem editor agora. Cada automação nasce de um gatilho real, uma por vez, e mensagem só sai com
   aprovação. Recomendo: sim, porque ele mesmo disse que não sente falta, e um editor leva semanas.
4. **Relatório pra Débora:** depois do primeiro mês medido, uma página por mês tirada do funil dela, só com o negócio
   dela e sem o nome Horus (trava do cliente). Recomendo: sim; é o "relatório de 1 página" da fila de ferramentas de
   21/10, com venda nomeada.

**Respostas possíveis:** "tudo como recomendado", o número que muda, ou "não". **O que fazer em cada uma:**
- **Tudo como recomendado:** pedir a ele a conta do GoatCounter (ele cria, grátis; o código do site não é segredo) e
  ligar o contador e a contagem do clique no WhatsApp no site da Débora (Netlify, conferir cada arquivo em 200); depois,
  o passo 2 (aba no Hounder com a tabela `funis`, `hd_salvar_funil` e os números do contador no funil); o relatório
  entra com o primeiro mês medido, com tarefa e data.
- **Mudou o 1:** ajustar o protótipo no que ele disser e publicar de novo.
- **Mudou o 2:** começar pela aba no Hounder, com o funil da Débora mostrando "não medido".
- **Mudou o 3:** desenhar o editor de "quando... então..." no próprio cartão, com o custo estimado antes.
- **Mudou o 4:** guardar o relatório pra depois e anotar aqui.

## 8. Rodada 4: a tela Funis no Hounder (16/11/2026, fim da tarde)

**A direção dele.** Duas áreas por cliente: os **números** (site, tráfego, Google, Instagram, contatos) num painel
próprio, com gráficos; e o **mapa** pra o plano, os funis visuais (onde entram upsell e downsell) e as automações
(ver as ligadas e criar). O painel da Débora não se monta agora: a operação dela não começou.

**Minha opinião (dada a ele):** concordo com a divisão, porque é o desenho de quem faz isso bem (o HighLevel e a
Reportei pros números, a Funnelytics e o Klaviyo pro desenho), e cada área tem um ritmo: o painel se lê uma vez por
mês, o mapa se mexe todo dia. Duas ressalvas: (1) "criar automação" no mapa é escrever a regra no cartão ("Quando...
Então..."); quem faz ela rodar é o Claude no Farejador, uma por vez, porque um editor que executa sozinho levaria
semanas e mensagem nunca sai sem aprovação; (2) o contador de visitas da Débora precisa ser ligado antes do painel,
senão ele nasce vazio.

**O que está no ar** (`https://hound-dog-omega.vercel.app/#/funis`):
- **Lugar Funis** no grupo Clientes, abas **Mapas** e **Automações** (decisão 1 da seção 6). Botão **Mapa** no cartão
  de cada cliente (tela Clientes): abre o mapa dele ou já oferece criar.
- **Lista à esquerda:** Clientes (mapas com cliente, e cliente sem mapa com "criar") e A Horus. Bolinha laranja =
  cartões na vez do Marcelo.
- **Cartão:** ícone da marca (Simple Icons, CC0: Google Maps, Google, Google Ads, Instagram, WhatsApp, Meta, Facebook,
  TikTok, YouTube, Gmail, Analytics, Search Console, Drive, Agenda; o Claude é o mascote de pixel, como no resto do
  Hounder) ou um genérico (site, formulário, dinheiro, contrato...). Tipos: Origem, Página, Etapa, Mensagem, Posts,
  Oferta, Automação, Decisão e Estágio.
- **Ao vivo:** tarefa ligada (`tarefas_ids`) diz "atrasada desde dd/mm" ou "tarefa feita"; automação ligada (`auto`,
  catálogo em `app/js/automacoes.js`) mostra Ligada, Desligada, Você aperta, Só com etiqueta, Parada (Farejador ou
  WhatsApp desligado) ou **Rodando agora** (borda azul tracejada, ponto piscando e a linha correndo); estágio da
  esteira conta os leads de agora; "Aprovar a abertura" conta os leads esperando aprovação; entrega no ar diz "No ar".
- **Funil visual:** oferta de venda tem duas saídas, em cima "comprou" e embaixo "não comprou" (oferta "Outro" tem uma).
  "Novo mapa" tem 3 modelos: Em branco, Do sim em diante (cliente) e Funil de vendas (origens → página → oferta
  principal → upsell / downsell → obrigado → recuperação, pós-venda e a automação de obrigado).
- **Mensagem:** Enviar no cartão abre o texto; "Enviar pelo WhatsApp" mostra o texto exato e só manda depois do ok,
  pelo mesmo caminho da Caixa (`whatsapp_mensagens` + pedido `whatsapp_enviar`). Mapa da Horus só copia.
- **Segurança do dado:** a tecla Delete do desenhista fica desligada (cartão só se apaga pela gaveta, em dois cliques);
  salvar espera 0,7 s e grava ao sair da tela; mudança feita em outro lugar (outra aba, o Claude pelo chat) aparece
  sozinha quando o mapa não está sendo mexido.
- **Aba Automações:** as 22 do catálogo com o estado ao vivo, a última vez (o envio lê o último disparo enviado), em
  que mapa aparecem, e o link pra Ajustes (ligar e desligar continua lá).
- **Fora do mapa:** os números do negócio do cliente. Vão pro painel de cada cliente (tarefa "Montar o painel da
  Débora...", presa ao contrato dela).

**Arquivos:** `supabase/023_funis.sql`, `scripts/semear-funis.mjs` (levou os mapas do protótipo, já ligados às
tarefas e às automações), `app/js/telas/funis.js`, `app/js/telas/automacoes.js`, `app/js/automacoes.js`,
`app/js/marcas.js`, `app/css/funis.css`, `app/vendor/drawflow.min.*`, e no MCP `hd_funis` e `hd_salvar_funil`.

**Conferido em 16/11:** 39 checagens no Playwright (1440 e 390 px, conta de teste com escrita interceptada), no PC e em
produção, sem erro de JavaScript; verificador de design (`impeccable@4.8.2`) limpo na tela montada; os 17 arquivos em
200 no ar; as ferramentas do MCP testadas pelo mesmo caminho do Claude (leitura e pedido inválido recusado).
O protótipo da Vercel (`prototipos/funis/`) fica como referência; a tela de verdade é a do Hounder.

**Próximos passos (não começados):** o painel por cliente, quando a operação da Débora começar; a primeira automação
nova que ele escolher; e, se ele quiser, o mapa ler os posts reais da tela Instagram.

## Fontes

- Funnelytics: funnelytics.io, /mapping, /pricing, central de ajuda ("Direct vs Indirect Line") e os 57 artigos do
  /blog, baixados em 16/11 (cópia de trabalho no scratchpad da sessão, fora do repositório).
- Licença do n8n: github.com/n8n-io/n8n/blob/master/LICENSE.md. Preços: n8n.io/pricing (16/11). Suporte:
  support.n8n.io/article/can-i-use-your-license-for-my-use-case.
- Reddit: reddit.com/r/n8n/comments/1rq486u (lido pelo Playwright em 16/11).
- Kommo: kommo.com/br/recursos/crm/pipeline-triggers. GoHighLevel: guias de terceiros sobre pipelines e workflows.
- Drawflow: npmjs.com/package/drawflow (0.0.60, MIT), github.com/jerosoler/Drawflow.
- Rodada 3 (16/11): funnelytics.io e /pricing; help.klaviyo.com (artigos 115002779351 "Understanding flow analytics" e
  115002779271 "How to manage messages within a flow"); help.clickup.com ("Add tasks and Docs to a Whiteboard");
  help.activecampaign.com ("Automations Map"); reportei.com e /planos-e-precos; rdstation.com/ferramentas/benchmarking-do-funil-de-vendas;
  onelittleweb.com e sceptermarketing.com (análises do HighLevel, preços de 2026); outreach.ai, planhat.com e
  gartner.com/reviews/market/account-planning-tools (plano de conta e whitespace); pipelinesync.net (Miro + HubSpot).
  As fotos das telas foram tiradas pelo Playwright, só leitura, e ficaram no scratchpad da sessão.
