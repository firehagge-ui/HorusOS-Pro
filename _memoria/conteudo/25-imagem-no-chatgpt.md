# Imagem e slide no ChatGPT, com o carrossel coerente

> 23/10/2026. O Marcelo monta os posts da May no projeto do ChatGPT "Mayara Barros Redes Sociais" e o
> resultado é bonito; o problema é manter a cara igual entre os slides. Base: o que se viu no projeto
> (9 conversas, 16 referências nas Fontes), os testes com o Codex (`ferramentas/agy/teste-2026-10-23.md`)
> e o guia de prompt de imagem da OpenAI (cookbook, abr/2026). Ler junto com `20-direcao-de-arte.md`.

## A ordem que não se pula

1. **Plano completo primeiro**, sem abrir o ChatGPT: formato, objetivo, a ficha de direção de arte
   (`20-direcao-de-arte.md` §6) e o roteiro slide a slide com **texto exato**, função de cada slide,
   layout e imagem. Aprovado pelo Marcelo (texto e ficha juntos).
2. **Conversa nova dentro do projeto da marca.** O projeto carrega as Fontes (as referências visuais que
   o Marcelo juntou) e o conhecimento; conversa solta não vê nada disso e o estilo deriva. Um carrossel =
   uma conversa.
3. **Colar o roteiro inteiro no primeiro pedido** e dizer que os slides vêm um por vez. O modelo precisa
   saber o conjunto pra o slide 1 já nascer da série.
4. **Slide âncora:** gerar a capa, ajustar até aprovar. Ela vira a referência de todos os outros.
5. **Cada slide seguinte** pede: "mesmo estilo do slide 1" + a **lista do que se preserva** repetida
   (paleta em hex, fontes, cabeçalho e rodapé, textura, luz, margem) + só o que muda. O guia da OpenAI
   chama isso de repetir a lista de preservação a cada rodada; é o que segura a deriva.
6. **Texto entre aspas, literal**: "Escreva exatamente: '...' sem nenhum caractere a mais". Palavra rara
   ou nome próprio, soletrar.
7. **Folha da série** (todos os slides lado a lado) antes de mostrar: o que destoou volta pra geração.

## O que conferir em cada slide gerado

- Zoom em todo texto pequeno: CRP, ficha da obra, acento, nome. O texto grande sai limpo hoje; o pequeno
  ainda erra.
- A obra: comparada lado a lado com a imagem real anexada. Obra redesenhada pela IA não vai com ficha de
  museu (motivo da regra da May de 03/08, que continua valendo pra obra).
- Cabeçalho e rodapé iguais em todos (a moldura da marca).

## Limites conhecidos

- **Nu é bloqueado.** Pintura clássica com nu (o *Sísifo* de Ticiano) foi recusada pelo filtro de
  segurança no teste de 23/10. Nesses casos: o gerador faz só a cena (moldura vazia, mesa, luz, folhas) e
  o código encaixa a obra real e o texto (modo híbrido, `build.cjs`).
- **Não é editável.** Trocar uma palavra é gerar de novo. Por isso o texto é aprovado antes (passo 1).
- **Rosto e o que o cliente vende nunca por IA** (regra da casa, `CLAUDE.md`). A série com personagem
  constante (@ideiasquepagam25) funciona no nicho deles; aqui, rosto só o real e com autorização. **Exceção desde 13/11/2026:** post da Horus no jeito
  da @v4company usa pessoa, inclusive famosa, gerada no ChatGPT (decisão do Marcelo); o texto segue só com fato conferido.

## Recurso pra consistência máxima: o panorama

Quando o carrossel é uma cena contínua (uma mesa que atravessa os slides, uma linha do tempo), gerar
**uma imagem larga** e fatiar em slides do mesmo tamanho: a continuidade é garantida porque é uma imagem
só. Técnica conhecida como carrossel contínuo (fatias de 1080 × 1350 lado a lado, sem pular a emenda).
O gerador entrega no máximo 1536 px de largura, então serve pra 2 ou 3 slides por imagem.

## Capa-pôster da Horus (23/11/2026)

O nível que o Marcelo pediu em 23/11 (`referencias/conteudo/2026-11-23-pinterest-nivel-de-arte.md`): título que toca o objeto,
luz de cinema numa cor só, uma metáfora por capa. Isso só sai com o texto gerado junto da cena.

**Onde:** conversa nova dentro do projeto "Horus Instagram" do ChatGPT (instruções em
`identidade/social/chatgpt-projeto-horus.md`, Fontes = os seis painéis). Um carrossel por conversa.

**Ordem:**
1. O esboço aprovado já traz a capa (P1 a P6 sobre C1 a C6), a metáfora e o texto exato.
2. Primeiro pedido: o roteiro inteiro + "gere só a capa". Prompt em 7 blocos (abaixo).
3. Conferir o texto no zoom, letra por letra, acento por acento (Ç, Ã, Õ, É, Á, Ê). Errou: pedir de novo só a correção
   ("mantenha tudo igual, corrija a palavra X para 'Y'"). Até 3 tentativas; depois, a capa vai pro modo híbrido.
4. Miolo: cena com o espaço do texto vazio, mesmo bloco de estilo. Texto, número e fonte pelo HTML.
5. Objeto na frente da letra no miolo: gerar o mesmo objeto sozinho com fundo transparente ("Transparent background, PNG
   with real alpha channel"; conferir o alfa) e empilhar no HTML: cena, texto, objeto.
6. Logo da Horus e `@horusagencia.br` entram pelo HTML em todos os slides. O ChatGPT não desenha logo.

**Tamanho:** o ChatGPT entrega retrato em 2:3 (1024 × 1536) e o slide é 3:4 (1080 × 1440). O corte tira uns 85px em
cima e embaixo. Por isso o prompt pede o título e o objeto dentro da área central e as faixas de cima e de baixo livres.

**Os 7 blocos do prompt** (cena em inglês, texto do slide em português entre aspas):

```
Gere uma imagem:
1 FORMAT: Vertical portrait Instagram carousel cover. Keep the title and the hero object inside the central 3:4 area;
  leave the top 10% and bottom 8% free of text (logo and handle go there later).
2 IDEA: <a metáfora em uma frase: o que a imagem diz sem legenda>
3 HERO OBJECT: <o objeto nomeado, descrito sempre com as mesmas palavras em todo slide>
4 COMPOSITION: <onde fica o objeto, onde fica o título, QUAIS letras o objeto cobre ou em que objeto o texto vai impresso>
5 TEXT (render exactly, Portuguese with accents, nothing else):
  - small kicker, clean sans, white: "<chamada>"
  - hero words, ultra-condensed bold sans ALL CAPS, white, huge: "<palavra-herói>"
  - one word in elegant italic serif, electric blue #0077FF: "<palavra da voz>"
  - complement, smaller: "<complemento>"
6 STYLE LOCK: <colar o bloco de estilo da Horus>
7 AVOID: logos, watermark, any extra text or letters, English words, decorative light arcs or lens flares around the
  title, icons, clutter, more than one hero object, rounded card corners.
```

**Bloco de estilo da Horus** (colar igual em todo pedido; é o que segura a série):

```
High-end agency poster, photographic product-shot realism. Deep near-black violet background (#0E0918) with soft
vignette. Cinematic lighting with ONE electric-blue light (#0077FF) as rim or back light; the light comes from the
scene, never floating arcs. Shallow depth of field, subtle film grain. White text #F2F2F0. Ultra-condensed bold sans
like League Gothic for the facts, elegant italic serif like Instrument Serif for one emotional word. Generous margins,
lots of negative space, one hero object.
```

Slide claro da alternância: trocar a primeira frase do bloco por "Warm off-white paper background (#EFECE6) with
subtle paper grain and soft natural shadow; dark text #0E0918; electric blue #0077FF only on the highlighted word".

**Exemplo** (capa do MEI, P1 sobre C1; esboço v2 de 23/11, esperando aprovação):
- IDEA: o teto do MEI subiu, e o dono empurra o teto.
- HERO OBJECT: "a Brazilian barber in a black apron, about 35, pushing up with both hands a cracked glass ceiling panel".
- COMPOSITION: barbeiro na metade de baixo; o painel de vidro cobre a base das letras de "R$ 110 MIL"; luz azul
  entrando pelas rachaduras; faixa vazia embaixo do herói pra tarja.
- TEXT: chamada "O MEI vai poder faturar" e herói "R$ 110 MIL" (8 palavras). A tarja amarela "e tem uma pegadinha"
  entra pelo HTML: com ela o título passaria de 9 palavras.

## Automatizar sem o Chrome

O `codex exec` (logado no ChatGPT do Marcelo) gera imagem pelo terminal, sem Claude e sem Chrome,
aceita imagem anexada (`-i`) e foi testado em 23/10. O que ele ainda não tem: as Fontes do projeto.
Pra chegar perto do estilo do projeto, anexar as referências aprovadas da marca no próprio pedido.
