---
name: pauta
description: Pesquisa de mercado e ideias de post da Horus, no jeito da @v4company e do pesquisador do OpenSquad. Busca os casos reais da semana (marca grande, plataforma, data do comércio, IA no negócio), dá nota a cada um, abre a fonte dos melhores e devolve 3 ideias de carrossel prontas pra escolher, cada uma com capa, números conferidos, capítulos e a lição pro dono de negócio. Use quando o Marcelo disser "/pauta", "pesquisa ideias de post", "o que a gente posta essa semana", "traz ideias de carrossel", "faz a pesquisa", "Sherlock". Depois da escolha, segue na /carrossel.
---

# /pauta: as 3 ideias da semana

Desde 13/11/2026, o post da Horus é **manual**: o Marcelo chama esta skill no chat, escolhe uma das 3 ideias e segue na
`/carrossel`. A rotina automática de quinta (Farejador) foi desligada a pedido dele. O modelo de conteúdo é **100%
@v4company**, com estudo em `_memoria/conteudo/referencias/2026-11-13-v4company.md`: cada post conta um **caso real** em
capítulos e fecha com "o que isso muda no seu negócio".

O fluxo veio do pesquisador do OpenSquad (`researcher/find-and-rank-news`): várias buscas, de 10 a 15 candidatos, nota
de potencial e uma escolha só. Trocamos as 5 a 7 notícias deles por **3 ideias já com ângulo**, para o Marcelo decidir
numa olhada.

## Ler antes (sem listar pro Marcelo)

1. `_memoria/conteudo/referencias/2026-11-13-v4company.md`: §1 estrutura e §4 como a pauta muda
2. `identidade/social/perfil.md`: público (dono de negócio local, Salvador e Brasil) e o que nunca vai ao ar
3. `_memoria/conteudo/90-antipadroes.md`: temas que ele já recusou e por quê
4. `_memoria/integridade.md`: número sem fonte aberta não entra
5. As 2 últimas pautas em `marketing/conteudo/midia/pautas/` e os posts recentes em `social_posts`, para não repetir caso

## Passo 1: o foco

Se o Marcelo deu tema ou período, use. Se não deu, o padrão é: últimos 7 dias, dono de negócio local, nada de tema
repetido das duas últimas pautas. Não pergunte nada além disso.

## Passo 2: o radar da V4

Abra a grade da @v4company no Chrome logado do Marcelo (claude-in-chrome, ritmo de leitura, nunca curtir nem seguir) e
anote os casos dos últimos 12 posts. Serve para ver que tipo de caso está rendendo para eles e para **não sair no mesmo
caso na mesma semana**. O mesmo caso só entra se a nossa lição for outra e falar do negócio de bairro. Os carrosséis
baixam pelo embed: `node ferramentas/social/bin/referencias.mjs post <codigo> <pasta>`.

## Passo 3: a busca (no mínimo 5, cada uma por um lado)

- marca grande e varejo (Shopee, iFood, Magalu, Mercado Livre, Natura, Coca...): o que fizeram de diferente
- plataforma: Instagram, WhatsApp, Google, Meta, TikTok (mudança, recurso novo, fala do CEO)
- IA no negócio: ferramenta, caso de uso, número de adoção
- data do comércio nas próximas 3 semanas (Black Friday, Natal, volta às aulas, 11.11...)
- negócio local que virou caso (Brasil e Bahia), dado do Sebrae ou do IBGE

De 10 a 15 candidatos, cada um com título, fonte, link e data.

## Passo 4: a nota (0 a 10, a régua do OpenSquad adaptada)

| Critério | Pontos |
|---|---|
| Surpresa: o fato faz o dono parar? | 0 a 3 |
| Relevância pro dono local: ele se vê no caso? | 0 a 3 |
| Lição acionável: dá pra fazer algo amanhã na loja? | 0 a 2 |
| Atualidade: é desta semana ou da próxima data? | 0 a 2 |

**Vetos (saem antes da nota):**
- não tem 3 números conferíveis na fonte aberta;
- é tema que o Marcelo já recusou;
- não tem ponte com o negócio pequeno;
- é fofoca sem lição.

## Passo 5: as 3 melhores, já com o ângulo

Abra a fonte de cada uma (WebFetch; Firecrawl ou Playwright se bloquear). Confira cada número. O que não se conferir
vira pendência, nunca slide. Para cada ideia:

- **O caso** em uma frase, com a fonte e a data
- **A tensão** (o fato que vira a cabeça) e os **3 a 5 números** com a fonte de cada um
- **Capa:** assunto em letra média, a palavra-choque gigante e a tarja azul. Mais 1 capa alternativa
- **Capítulos:** de 5 a 8 slides, uma linha cada
- **O que muda no seu negócio:** a ação concreta pro dono pequeno
- **Imagem-chave:** a cena do ChatGPT (pessoa, inclusive famosa, vale desde 13/11; objeto 3D da marca do caso)
- **Nota** e o porquê

Recomende 1 e diga o porquê em uma frase.

## Passo 6: salvar e mostrar

- Salve em `marketing/conteudo/midia/pautas/<AAAA-MM-DD>.md` (data de hoje). Se o arquivo já existe, crie `-v2`.
- No chat vai a tabela curta: #, caso, capa, nota e a recomendação. Depois, os detalhes das 3.
- Feche com uma pergunta só: "Qual vira carrossel?". Ele escolhe, troca, pede "busca mais" ou combina duas.
- Se ele pedir "busca mais", volte ao Passo 3 por outros lados e não repita candidato.

**Acerto (17/11/2026, repetir):** a primeira pauta manual voltou com "Gostei dos três. Faça do 1". O que funcionou:
tabela curta com a capa de cada ideia, números reabertos na fonte (dois saíram corrigidos na releitura), a recomendação
com o prazo que mata o tema ("a Black Friday é em 27/11, o post só vale se sair até 24/11") e a lista do que ficou de
fora com o porquê. As ideias não escolhidas ficam marcadas no topo da pauta como candidatas da próxima.

Escolhida a ideia, siga na `/carrossel` a partir do esboço. O que já está na pauta não se pesquisa de novo.
Escreva no jeito do Marcelo (`_memoria/preferencias.md`, "Como escrever").
