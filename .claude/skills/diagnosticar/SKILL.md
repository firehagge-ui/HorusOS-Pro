---
name: diagnosticar
description: >-
  Diagnóstico de negócio antes de recomendar solução. Use quando o pedido é uma decisão sobre o que fazer, e não a execução de uma peça já definida: o que oferecer a um cliente ou lead, estratégia de canal ou de crescimento, um pedido de cliente que talvez não seja a melhor resposta, uma oportunidade ou um risco. Devolve a recomendação que o Claude assinaria, com o problema real entendido, caminhos comparados e o que falta saber. Reunião de venda e proposta vão pela /reuniao, que usa esta no meio.
---

# Diagnosticar

**Objetivo:** chegar à recomendação que você assinaria para o negócio do cliente e para a Horus.

**Pronto quando:** há uma recomendação clara, o porquê com evidência marcada (fato, hipótese, opinião), dois ou três
caminhos de verdade diferentes comparados (um deles fora do que a casa já vende), o que ninguém pediu e importa, o que
precisa do ok do Marcelo e o que falta saber.

**Graus de liberdade.** Os passos abaixo são o método padrão: siga, a não ser que haja motivo melhor, e diga o motivo em
uma linha. A constituição do `CLAUDE.md` não muda: integridade, compliance e o ok do Marcelo para o que sai para fora.
Diagnóstico pequeno pede resposta pequena; o tamanho acompanha o que a decisão vale.

## Como pensar

1. **O objetivo.** O que o pedido quer resolver no negócio do cliente? E na Horus: o caso traz caixa, prova ou porta, e
   quanto tempo isso justifica?
2. **O contexto.** Abra o dossiê do cliente (`clientes/<nome>/`), a ficha e as conversas no Hounder, e o que já foi
   decidido, tentado ou recusado (preço, travas, reuniões, mensagens). Decisão antiga do Marcelo se respeita; se os fatos
   mudaram, diga.
3. **O negócio.** Como o dinheiro entra, onde vaza, o que faz o cliente dele comprar, voltar e indicar. As dez perguntas
   do catálogo (`_gestao/catalogo/README.md`, "O método de cada nicho") servem de roteiro; responda as que mudam a
   decisão.
4. **O problema real.** O pedido literal resolve o problema? Separe o sintoma (o que foi pedido) da causa (aquisição,
   conversão, atendimento, retenção, operação, preço, posicionamento). Se o pedido for a solução errada, diga e mostre a
   certa.
5. **O que investigar.** Pesquise o que pode mudar a decisão: concorrentes da região, preço de mercado, regra de
   conselho ou de plataforma que pode ter mudado, casos de outro nicho ou país que resolveram a mesma dor. Não pesquise
   o que o repositório e o Hounder já respondem nem o que não muda a decisão. Toda afirmação sai marcada: fato com a fonte,
   hipótese com o jeito de testar.
6. **Os caminhos.** Abra dois ou três caminhos de verdade diferentes. Pelo menos um fora do que a Horus já vende: o
   catálogo e as invenções dele, uma solução que já funcionou em outro nicho ou país (com de onde veio), ou uma
   combinação nova. "Ainda não temos" não é filtro; vendeu, a casa constrói, sem nunca dizer que já fez.
7. **A comparação.** Para cada caminho: impacto no dinheiro do cliente, viabilidade (a Horus entrega? em quanto tempo? com
   que custo e capacidade?), risco (compliance, reputação, dependência) e como medir se deu certo.
8. **A recomendação.** Escolha um caminho e defenda. Diga o que muda se uma premissa estiver errada e qual o primeiro
   passo concreto.
9. **O que é do Marcelo.** Preço, escopo, gasto e o que sai para fora: traga a recomendação pronta. Mensagem para lead
   ou cliente passa pela `/prospeccao`.

## O que devolver

```
Recomendo: <uma ou duas frases>
Por quê: <evidência marcada: fato (fonte) · hipótese (como testar) · opinião>
Caminhos que comparei:
  A <...>  ·  B <...>  ·  C <fora do catálogo: ...>
Fora do pedido: <até três linhas: oportunidade ou risco que muda a decisão>
Precisa do seu ok: <preço, escopo, gasto, envio>
Falta saber: <o que, e como descubro>
```

Quando o diagnóstico vira projeto, acrescente: entregáveis, fases, prazo e o que mede cada fase. O preço é decisão do
Marcelo: traga a faixa com a lógica, nunca o valor fechado como fato.
