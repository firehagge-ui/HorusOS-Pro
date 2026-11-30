# Revisão das regras da casa (23/11/2026; fechada em 30/11)

> **Decisão do Marcelo, 30/11/2026:** "Não faça o item 1, deixe como está." Os itens 2, 4 e 5 (mensagem e post) ficam
> como estão: o revisor segue vetando o que veta hoje, o post segue no molde V4 e o esboço segue completo. Não propor de
> novo sem fato novo (uma mensagem perdida pelo veto, um post travado pelo molde).

> **25/11/2026, depois da reorganização.** Parte já está aplicada no núcleo novo:
> - **Item 1 (trava × repertório):** a constituição do `CLAUDE.md` é a trava; as skills são o método padrão, que se pode
>   pular dizendo o porquê em uma linha.
> - **Item 3 (oferta):** "antes do cardápio, o negócio" virou a `/diagnosticar`, que a `/reuniao` usa.
> - **Item 5, no núcleo:** o `CLAUDE.md` caiu de 578 para 209 linhas, e as regras de site e de post carregam só na pasta delas.
> - **Item 6 (site):** a doutrina ficou; a `/criar-site` só virou fluxo.
>
> O item 2 (o que o revisor veta na mensagem), o item 4 (o "100% V4" e o esboço de 5 linhas no post) e o item 5 nas
> áreas de mensagem e de post ficaram com o Marcelo, que respondeu "não" em 30/11.

> Marcelo, 23/11/2026: "a gente tem bastante regras. Eu acho que a gente poderia rever algumas delas, que a gente acaba
> realmente ficando engessado. Veja quais são as consequências disso [...] Não em soluções malucas, mas [...] soluções
> validadas [...] Desde soluções até o formato dos nossos carrosséis."
>
> O que li inteiro: `CLAUDE.md`, `_memoria/prospeccao/15-o-que-deu-certo.md`, `90-cara-de-ia.md`, os vetos do revisor
> (`ferramentas/hound-dog/app/js/revisor.js`), "Como escrever" (`preferencias.md`), a skill `/carrossel`, o catálogo
> (`_gestao/catalogo/README.md`) e a oferta em fases (`comercial.md`). Dos antipadrões de post e de site, só os títulos.

## 1. O tamanho do problema

- **Volume:** `CLAUDE.md` tem 578 linhas. Os antipadrões de site têm 1.438, os de post 362, os aprendizados da prospecção
  414. Contando "nunca", "sempre", "proibido", "veto" e 🔴 nos arquivos de regra, passam de 350.
- **Tudo tem o mesmo peso.** "Nunca presumir dígito de telefone" e "sem parêntese na mensagem" estão escritos com a mesma
  força. Quando tudo é 🔴, nada é.
- **Regras brigam entre si.** Duas viraram lei ao mesmo tempo no post: "100% V4, copiar slide por slide" (13 e 17/11) e "o
  nível dos seis painéis do Pinterest" (23/11). Na mensagem, a regra 12 diz "sem áudio" e a pesquisa do Reddit (17/11) diz
  que o que mais fecha é a conversa na voz.

## 2. As consequências que já aconteceram

| Onde | O que aconteceu | O que a regra fez |
|---|---|---|
| Mensagem | Wagner (23/11): seis versões, e a que saiu era quase a do Marcelo | cada versão minha passava por 14 regras, 26 vícios e o revisor, e saía certa e sem a voz dele |
| Mensagem | O texto dele ganhou do meu 4 vezes (Michele 03/11, Débora 09/11, Mônica 17/11, Wagner 23/11) | a regra produz texto que passa no teste, não texto de gente |
| Mensagem | Lote de 29/09: o mesmo esqueleto em 4 leads, todos fechando em "quer que eu te explique?" | fórmula seguida à risca vira molde repetido |
| Mensagem | O Marcelo demora a responder com medo de errar | a régua alta dá a ideia de que existe uma resposta perfeita |
| Oferta | 15/11: cinco leads caíram porque já tinham site funcionando | o estudo saía com o que a casa vende (site e Google), não com o que o negócio precisava |
| Oferta | O caso da joalheria (grupo de WhatsApp) nunca sairia de um estudo nosso | o catálogo existe, mas a oferta em fases puxa sempre pra "site + Google primeiro" |
| Post | Black Friday (17/11): 6 rodadas depois do render | copiar a V4 slide por slide prendeu cada decisão a um molde de outra empresa |
| Post | MEI: esboço parado desde 18/11, perdeu a data de 21/11 | cada regra nova pede refazer o esboço antes de sair alguma coisa |

## 3. A proposta: dois tipos de regra

**Trava:** protege o cliente, o dinheiro ou a reputação. Não se negocia e fica como está.
- Integridade: nada inventado, `[FALTA]`, nunca presumir dígito.
- Compliance de cliente regulado.
- IA nunca no que o cliente vende.
- WhatsApp: disparo aprovado, 10 por dia, sem bot respondendo sozinho fora do pedido.
- Deploy: zip por Python, cada arquivo em 200.
- O que é do Marcelo: gasto, preço, o que sai pra fora, gosto.
- Nada irreversível no calor; apagar só o que foi pedido; Hounder sincronizado; toda data vira tarefa.
- Formato técnico do post: 1080 × 1440 (Horus), 1080 × 1350 (cliente), corpo a partir de 34px, nada abaixo de 24px.

**Repertório:** o que já funcionou. É ponto de partida, não gaiola. Pode sair dele quando o caso pede, dizendo em uma
linha qual regra, por quê e o que se ganha.
- As fórmulas de mensagem ("pra evitar que", "Posso te mostrar como ficaria?"), a lista de cara de IA, os tamanhos.
- A oferta em fases como ordem do que oferecer.
- O molde V4, os seis painéis, os nove formatos, os modelos de capa e de miolo.
- Os antipadrões de gosto (os de bug técnico são trava).

## 4. As decisões (recomendação e porquê em cada uma)

1. **Regra-mãe no `CLAUDE.md`: trava × repertório**, como no §3. Cada arquivo de regra ganha no topo a marca "trava" ou
   "repertório". Recomendo: é o que destrava o resto, e nenhuma proteção sai.
2. **Mensagem:**
   - O revisor mantém como veto só preço fora do combinado, promessa de resultado e marcador esquecido.
   - Parêntese, travessão, tamanho, lista de três e "uma pergunta só" viram aviso na conversa com quem já respondeu e na
     mensagem pra cliente.
   - No primeiro contato frio, tudo segue como está, porque ali a pesquisa mediu.
   - "Posso te mostrar como ficaria?" vira um dos fechos, não o fecho fixo.
   
   Recomendo: a voz dele vence a lista, e a regra nova de 23/11 (ele escreve primeiro) já vai nessa direção.
3. **Oferta:** a oferta em fases continua como jeito de cobrar (entrada que prova, depois mensalidade), mas deixa de dizer
   o que oferecer. O que oferecer sai do negócio do cliente (regra gravada em 23/11 no `CLAUDE.md`, "Antes do cardápio,
   o negócio"). Recomendo.
4. **Post da Horus:**
   - **Fixo:** tamanho, legibilidade, moldura (olho da Horus, @, azul), fato com fonte, imagem nova do ChatGPT.
   - **Livre:** estrutura e linguagem. A V4, os seis painéis, o @emidioscruz e os nove formatos viram uma estante de
     referências, e cada post diz o que pegou de onde.
   - Saem o "100% V4" e o "copiar slide por slide".
   - O esboço encolhe pra 5 linhas: ideia, capa, sequência dos slides, imagens e data. Continua aprovado antes de
     qualquer imagem.
   
   Recomendo: o post da Horus quase não sai, e o MEI é a prova.
5. **Enxugar:** cada área ganha no topo "o que nunca muda", em até 10 linhas; o resto fica embaixo como histórico de
   consulta. Quando duas regras brigam, a mais nova vence e a antiga sai. Uma sessão por área, na ordem mensagem → post →
   `CLAUDE.md`. Recomendo, depois dos itens 1 a 4.
6. **Site: não mexer agora.** Quase tudo ali é bug técnico que já aconteceu, e o passe duplo com estudo de concorrente
   está dando resultado. Revejo quando montar o próximo site. Recomendo.

Resposta esperada: "tudo como recomendado", o número que muda, ou "não".

**O que fazer em cada resposta:**
- **Sim:** aplicar 1 → 4 → 2 → 3 → 5, um por vez. O item 2 mexe no `revisor.js` (o `passo` já separa frio e
  conversa), que o painel e o Farejador usam: publicar o painel e reiniciar o Farejador. O item 4 refaz o esboço do MEI
  em 5 linhas. Gravar a decisão no topo deste arquivo.
- **Número que muda:** aplicar só o resto e anotar aqui o que ficou de fora e por quê.
- **Não:** anotar aqui; as regras ficam como estão.
