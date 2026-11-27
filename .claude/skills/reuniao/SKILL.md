---
name: reuniao
description: Fluxo da venda, da reunião marcada ao contrato. Prepara a R1 (o negócio do cliente, pesquisa, caminhos, preço, demo e a folha de uma página), registra o que saiu dela, monta a proposta e, se fechou, abre o cliente. Use em "prepara a reunião", "R1 com", "monta a proposta", "como eu apresento o preço", "como foi a reunião", "/reuniao".
---

# Reunião de venda

**Objetivo:** entrar sabendo mais do negócio do cliente do que ele espera, com um caminho recomendado, o preço que o
Marcelo decidiu e o que mostrar; e sair com o próximo passo combinado ali dentro. O compromisso se tira na reunião,
nunca no grupo de WhatsApp depois.

**Pronto quando, antes da reunião:** a folha está na pasta do cliente, o preço tem o ok do Marcelo, a demo (se houver)
está no ar e a reunião está na agenda do Hounder. **Depois:** o que aconteceu está no Hounder, a proposta saiu (se ele
pediu) e cada data virou tarefa.

O fluxo junta o que a casa tem de venda: `_memoria/comercial.md`, a `/diagnosticar`, o catálogo de `_gestao/catalogo/`, o
network (`_conhecimento/network/`), a `/criar-site` no modo esboço, o `/conselho` e a `/prospeccao`. Siga a ordem e pule
uma etapa só com motivo, dito em uma linha. Reunião pequena pede preparo pequeno.

## 1. O caso

- Abra o dossiê (`clientes/<nome>/` ou `_leads/<nome>/`), a ficha e as conversas no Hounder (`hd_empresa`,
  `hd_mensagens`). Anote o que já foi prometido, recusado ou decidido, e quem indicou.
- Lead sem investigação: faça as seis camadas da esteira antes (empresa e pessoas, reputação, presença, dinheiro e
  momento, concorrência do bairro, cruzamento em hipóteses).
- Quem vai, presencial ou online, e quanto tempo: `comercial.md`, "Presencial ou digital?". O Marcelo sozinho ganha a
  folha de uma página (regra de 23/11).

## 2. O negócio

Rode a `/diagnosticar`: como o dinheiro entra, onde vaza, o problema real por trás do pedido, e dois ou três caminhos de
verdade diferentes, um fora do que a casa já vende (o catálogo e o que já funcionou em outro nicho ou país, com a
fonte). Pesquise o que pode mudar a decisão: concorrentes, preço de mercado, regra do conselho. Site e Google não são a
resposta padrão. Já existe diagnóstico escrito na pasta (proposta ou estudo de menos de um mês)? Reuse, diga em uma
linha de onde veio e pesquise só o que mudou desde então (o lead mudou de cidade, o concorrente abriu, a regra mudou).

**Sai quando:** a recomendação está escrita, com a evidência marcada como fato, hipótese ou opinião.

## 3. A oferta e o preço

- Oferta em fases (`comercial.md`, "Preço: a oferta em fases"): entrada que o cliente aceita fácil, e a recorrência
  depois.
- O custo de não fazer nada, em reais, sem inventar (`comercial.md`, "O custo da inação").
- Opções lado a lado, em reais: quanto ele paga, quanto sai do bolso do cliente dele, quantos atendimentos empatam e
  quanto a Horus recebe (lição da MB Barbearia, 19/10).
- Antes do número, o network: `_conhecimento/network/pacotes-e-precos-2026-10.md` e
  `apresentacao-de-preco-e-objecao.md`. Preço baixo para "entrar" as mentes vetam (`comercial.md`).
- **Preço e escopo são do Marcelo.** Chegue com a recomendação e o porquê; ele decide. A pergunta vira tarefa no Hounder
  com as respostas possíveis e o arquivo da proposta. Decisão cara, irreversível ou de cliente regulado: `/conselho`.

## 4. A demo

Mostrar antes de vender (`comercial.md`, "Mostrar antes de vender"): depois do interesse, uma peça feita para o negócio
dele, como esboço do site, página do Google arrumada ou protótipo da ferramenta. O esboço sai pela `/criar-site`, modo
esboço para reunião. Material não definitivo leva "Demonstração"; PDF que ele pode repassar leva "Simulação" na capa. Na
reunião, mostre também o Google e o Instagram dele, ao vivo.

## 5. A folha

Escreva `clientes/<nome>/reuniao-AAAA-MM-DD.md` pelo molde `references/folha-da-reuniao.md`. A folha é interna: achados,
conta, preço, roteiro e respostas num lugar só, na língua do Marcelo. Peça para o cliente só quando ele pedir. A reunião
vai para a agenda do Hounder (`hd_agendar`) e o "antes de sair" vira tarefa.

## 6. Depois da reunião

- O Marcelo conta em três linhas como foi. Grave no Hounder (`hd_registrar_atividade`, `hd_mover_estagio`) e a lição em
  `comercial.md` quando ela vale para a casa.
- Ele pediu proposta: mande em até 24 horas, com as fases, o que entra em cada uma, o prazo, o preço decidido e as
  condições (contrato padrão em `templates/contrato-padrao.md`). A mensagem que leva a proposta passa pela `/prospeccao`.
- "Vou pensar" é sinal, não é não (`comercial.md`, "Os três movimentos"): o follow-up sai com data, pela `/prospeccao`.
- Toda data dita vira tarefa no mesmo turno.
- **Fechou:** a `/novo-projeto` abre o cliente (contrato, entrada, acessos e a foto do antes). **Não fechou:** o motivo vai
  para a ficha, com a data de voltar quando houver.
