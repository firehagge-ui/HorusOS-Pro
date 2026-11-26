# Biblioteca de modelos de carrossel por nicho (23/11/2026)

> Marcelo, 23/11/2026: "essas imagens que te enviei, acho que servem para certos nichos. Guarde isso. [...] ter vários
> modelos, vários carrosséis prontos para vários nichos, porque a gente consegue reaproveitar [...] conectar o Hounder,
> uma parte meio que de canvas, onde a gente vai ter acesso a uma biblioteca com vários modelos de carrosséis de vários
> nichos [...] Será que é possível?"
>
> É possível, e metade já existe: o Hounder tem o Estúdio, um editor em canvas desde 21/10 (§4). A decisão de quando
> a tela entra está no §5.

## 1. O que é um modelo

Um modelo é a **receita** do carrossel, nunca a imagem. Tem cinco partes:

1. **Moldura e layouts em HTML:** as capas (P1 a P6 sobre C1 a C6), o miolo (Ma a Mf sobre M1 a M11) e o CTA, com cor
   e fonte em variáveis no topo do arquivo. Mudar de marca é trocar as variáveis.
2. **O pedido do ChatGPT:** o bloco de estilo (luz, material, cor, clima) e o pedido de cada vaga, com lacunas:
   `[OBJETO QUE MOSTRA A IDEIA]`, `[TÍTULO DA CAPA]`, `[CENA DO CASO]`. Formato em `25-imagem-no-chatgpt.md`, "Capa-pôster".
3. **O painel de referência** (`referencias/conteudo/2026-11-23-pinterest/`) e o que se leva dele.
4. **Um post de exemplo** feito com o modelo, com a folha. É a prova de que o modelo funciona.
5. **Nichos e travas:** pra quem serve e o que o compliance do nicho proíbe (manual de 23/11, §10).

Fica fora do modelo: a imagem pronta (toda imagem nasce nova, regra de 13/11; imagem de um cliente nunca vai pra outro),
número, depoimento e o tema. Em post de cliente, a cor e a fonte do `marca.md` dele substituem as do modelo.

## 2. Por que reaproveitar

- Hoje cada post da Horus começa do zero: referência, layout, pedido do ChatGPT e as rodadas (a Black Friday de 17/11
  teve seis). Com o modelo, o post novo começa no texto e na cena do caso.
- O card do network (`_conhecimento/network/social-media-carrossel-e-ia.md`) diz que falta medir o **tempo por post**, e a
  casa só volta a vender post mensal com esse número. A biblioteca baixa esse tempo, e a medição mostra quanto.
- Na prospecção, o modelo vira demo: na reunião, o lead vê um carrossel do nicho dele com a marca dele.

## 3. Onde mora e como nasce (fase 1, sem código)

- Pasta `_biblioteca/carrosseis/<modelo>/`: `carrossel.html`, `receita.md`, `exemplo.jpg` (folha pequena do post de
  exemplo) e `miniatura.jpg`. O índice é o `README.md` da pasta, uma linha por modelo: nome, nichos, painel, post de
  exemplo. A folha pequena e a miniatura ficam só pra mostrar; nunca entram num post.
- **Todo carrossel da Horus no nível novo vira modelo** no dia em que entra agendado: copiar o `carrossel.html`, trocar
  texto e imagem por vagas, escrever a receita, guardar a folha pequena. O primeiro é o "Azul no escuro", do post do MEI.
- **Os seis painéis viram modelo de nicho** quando um cliente ou um lead com nome daquele nicho pedir post, ou para a demo
  de uma reunião marcada. Até lá, ficam como semente no §10 do manual de 23/11.

## 4. No Hounder (fase 2)

O canvas já existe. O Estúdio (`ferramentas/hound-dog/app/js/estudio.js`, 21/10) edita carrossel 1080 × 1440 com
camadas, imagem arrastada ou colada, ímã, desfazer e aviso de fonte pequena, e salva o post em `social_posts`. Tem hoje
cinco modelos fixos no código, na identidade antiga (DM Sans).

O que falta pra virar a biblioteca:
1. Aba **Modelos**, com um cartão por modelo (miniatura e post de exemplo) e filtro por nicho.
2. **Usar modelo:** escolher a marca (Horus ou cliente) e abrir no Estúdio com os slides, as vagas de imagem e a cor e a
   fonte da marca.
3. Em cada vaga, **o pedido do ChatGPT pronto**, com botão Copiar. A imagem gerada volta arrastada pra vaga.
4. **Salvar como modelo** a partir de um post pronto.
5. As fontes novas no Estúdio (League Gothic, Instrument Serif, IBM Plex Sans) e a paleta de cada marca.
6. Modelo guardado no banco, numa tabela nova, e não fixo no código.

Limite: a capa-pôster sai do ChatGPT com o título junto. O canvas cuida do miolo, da moldura, dos números e do objeto
recortado por cima do texto. Decisão técnica na hora de construir: um formato só (o documento do Estúdio, o mesmo de
`conteudo.estudio`), com os modelos HTML da fase 1 convertidos pra ele.

## 5. Quando a fase 2 entra (decisão do Marcelo; tarefa no Hounder)

A regra de 21/10 diz que ferramenta nova entra quando barateia um serviço que alguém paga em até 30 dias, ou quando é a
demo de uma venda com nome. A tela faz parte da tarefa "Conteúdo mensal (carrossel e posts) pronto para vender" (prazo
18/12, objetivo O7), que pede o tempo medido.

**Recomendação:** a fase 1 começa já, porque sai de cada post sem custo a mais. A tela do Hounder vem depois de **três
posts** no nível novo com o tempo medido, ou antes, se um cliente ou lead com nome pedir post. Três posts dão três
modelos testados e o número do tempo, e a tela nasce em cima de modelo que funcionou.

Respostas: "como recomendado"; "construir já" (eu monto a tela em cima do modelo do MEI, assim que ele for aprovado);
"não" (fica só a fase 1).
