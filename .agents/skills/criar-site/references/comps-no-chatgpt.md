# Comps no ChatGPT: a direção aprovada em imagem antes do HTML

Opcional, na etapa 2 da `/criar-site`. Vale quando a direção é nova para a casa, quando o cliente é exigente, ou quando o
Marcelo quer ver antes. Mostrar a direção em imagem e aprovar antes do código é o mesmo "esboço aprovado antes do slide"
do carrossel: uma rodada de imagem custa minutos, uma rodada de HTML custa horas. Destilado da antiga skill
imagegen-frontend-web (25/11/2026).

## Como gerar

- **Onde:** ChatGPT, pelo Chrome do Marcelo, numa conversa dentro do projeto da marca (o mesmo caminho das imagens de post,
  em `_memoria/conteudo/25-imagem-no-chatgpt.md`). Gerar pelo Chrome dele é ação dele: com o ok, ou ele gera e traz.
- **Uma imagem por seção, sempre na horizontal** (16:9 no hero, 16:10 nas outras). Nunca a página inteira numa imagem
  alta: ela sai miúda e não serve de especificação. Uma landing comum dá de 5 a 7 imagens.
- **O pedido de cada imagem leva o plano da etapa 2:** paleta por papel, as duas fontes (ou o estilo delas), o
  elemento-assinatura, o texto real da seção e o que a seção precisa fazer.
- **Um mundo só:** mesma paleta, mesma família de tipo, mesmo botão, mesmo raio e mesmo tratamento de foto em todas.
  Quem passa pelas imagens tem que ler um site só.
- **Ritmo:** alterne seção grande e cheia, seção média e seção mínima com muito respiro. Fileira de blocos iguais é
  sinal de IA.
- **Hero:** texto à esquerda e foto à direita é o padrão mais gasto. Considere texto sobre a foto, centrado, embaixo à
  esquerda ou a foto como tela inteira, e use o clássico só quando ele for de fato o melhor.

## A trava

As fotos dos comps mostram o lugar e o clima da imagem no layout; no site entra a foto real do cliente. Rosto de
profissional, produto, ambiente e obra do cliente nunca saem de IA. Texto que a imagem inventar não vale: o texto é o do
plano. Em cliente regulado, nada no comp promete o que o conselho veta.

## Depois da aprovação

O Marcelo aprova ou corrige seção por seção. Correção de gosto vira linha em `_memoria/design/90-antipadroes.md` com o
porquê. Os comps aprovados vão para `clientes/<nome>/comps/` e, na construção, seguem
`references/do-mockup-ao-codigo.md`.
