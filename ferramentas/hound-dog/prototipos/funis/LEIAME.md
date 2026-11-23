# Protótipo da tela Funis (16/11/2026)

> **Superado no fim da tarde de 16/11:** a tela de verdade está no Hounder (`https://hound-dog-omega.vercel.app/#/funis`,
> código em `app/js/telas/funis.js`, dados na tabela `funis`). Este protótipo fica como referência do estudo; mexer
> aqui não muda o Hounder. O "Funil" de números daqui virou o painel de cada cliente (a construir, PLANO-FUNIS.md §8).

Passo 1 do `ferramentas/hound-dog/PLANO-FUNIS.md`: o canvas de funis com cartões que se arrastam e se ligam, fora do
Hounder e sem banco, pro Marcelo mexer e dizer se é isso antes de a tela entrar no painel.

**No ar (abre com o login da Vercel):** https://hounder-funis-prototipo-haggecelo-yahoocoms-projects.vercel.app

## O que tem

- **Lista de clientes à esquerda (rodada 3, 16/11 à tarde).** Clientes (Débora; Grão da Serra apagado, sem mapa) e
  A Horus (Aquisição). A bolinha laranja conta os cartões na vez do Marcelo. No celular vira uma faixa que rola de lado.
- **Página do cliente:** nome, a troca **Funil | Mapa** e a faixa de números do topo (`placar` em `js/dados.js`), que
  aparece nas duas visões. No Mapa ela encolhe pra só o número; no celular some no Mapa.
- **Duas visões (16/11, pedido do Marcelo: funil não é mapa).** "Funil" abre primeiro: o caminho com o número em cada
  etapa, do jeito da Funnelytics (`htmlCaminho` em `js/funis.js`; bloco `caminho` em `numeros`), a pior passagem em
  vermelho quando tudo está medido, e as cinco perguntas. O que não se mede aparece como "não medido". "Mapa" é o canvas.
- **Mapa:** dois mapas reais. "Débora Reis" (modelo Cliente, 33 cartões) e "Aquisição" (a esteira, 23 cartões).
  Seis tipos de cartão: Etapa, Automação, Mensagem, Posts, Decisão e Oferta. Clicar abre a gaveta com o texto, as
  mensagens (com Copiar e Enviar), as tarefas do Hounder, os links e de onde o dado veio. Tudo se edita ali.
- **Cartões vivos (rodada 3):** o cartão de entrega mostra o número dele (`medida`); o de posts mostra um quadradinho
  por post, cinza até existir (clicar no post na gaveta muda o estado, pra mostrar a cor); o de mensagem na vez do
  Marcelo tem "Enviar", que abre o texto, e o "Enviar pelo WhatsApp" da gaveta só mostra o aviso de que no protótipo
  nada sai. Automação se lê "Quando... Então..." (`quando` e `entao`); as duas novas da Débora estão como "Não existe".
- **Quem já tinha mexido** na versão anterior não perde nada: `migrar()` em `js/funis.js` põe os cartões novos no desenho
  guardado e marca `_v: 3`. No Chrome do Marcelo havia um mapa da Débora guardado e a migração rodou certo em 16/11.
- **Linhas:** cheia = já aconteceu ou anda sozinho; tracejada = depende de alguém; laranja = leva a um cartão na vez do
  Marcelo. A linha se pinta sozinha pelo estado dos cartões (`linhaCheia` em `js/funis.js`).
- **De longe** (zoom abaixo de 0,62) o cartão vira só título, estado e número, pra o mapa inteiro dar pra ler.
- **Automações:** 18 automações do Farejador em três grupos, com o estado lido no código e no banco em 16/11.

## Arquivos

- `js/dados.js`: os dois funis e a lista de automações. **É uma foto de 16/11/2026, 01h14.** Nada é ao vivo.
- `js/funis.js`: a tela. O modelo (cartões e ligações) mora aqui; o Drawflow só desenha e arrasta.
- `vendor/`: Drawflow 0.0.60 (MIT), copiado pra não depender de CDN.
- O que o Marcelo muda na tela fica no `localStorage` do navegador dele (`hounder-funis-proto-v1`). "Restaurar" volta ao original.

## Publicar de novo

Rodar desta pasta, **sem `--prod`**, e apontar o endereço estável para o deploy novo:

```
npx -y vercel@60.0.0 deploy --yes
npx -y vercel@60.0.0 alias set <endereço que o deploy devolveu> hounder-funis-prototipo-haggecelo-yahoocoms-projects.vercel.app
```

🔴 O funil traz o acordo e as mensagens da Débora: o endereço tem que ficar atrás do login. Depois de cada deploy,
conferir que `https://hounder-funis-prototipo.vercel.app` responde **404** e que o endereço longo responde **302**.
No primeiro deploy (16/11) a Vercel publicou como produção e o endereço curto ficou aberto por cerca de dois minutos,
até o `vercel alias rm hounder-funis-prototipo.vercel.app --yes`.

## Testar

`file:///.../prototipos/funis/index.html` abre direto, sem servidor. O teste de 16/11 (Playwright, 1440 e 390 px)
arrastou, ligou, editou, criou cartão, recarregou e restaurou, sem erro de console e sem cartão sobreposto. O da rodada 3
(38 checagens, 1440, 1280 e 390 px) conferiu também a lista, o placar, o caminho, a pior passagem, o Enviar em dois
cliques, os posts mudando de cor, a migração e a sobreposição de perto e de longe. O detector (`impeccable@4.8.2`) roda
limpo nos arquivos e na página servida.
