---
name: criar-site
description: Fluxo do site do pedido ao link no ar, em etapas. Junta contexto e material real, estuda 3 a 5 concorrentes com a /estudar-site, define a direção com passe duplo (e comps no ChatGPT quando vale), constrói com peça pronta e o impeccable, confere no navegador e no detector, publica e entrega no Hounder. Use em "criar site", "novo site", "landing", "esboço pra reunião", "refazer ou repaginar o site", "/criar-site".
---

# Criar site

**Objetivo:** o site que ganha dos concorrentes reais do cliente e faz a ação principal acontecer (o WhatsApp, o
agendamento, o orçamento). **Pronto quando:** está no ar, conferido no ar, com o link na resposta, e o Hounder sabe o que
vem depois.

O fluxo junta numa ordem só o que a casa tem para site: a doutrina de `_memoria/design/`, as skills `/estudar-site`,
`kit-buscar`, `kit-tipo`, `/impeccable`, `/assistir-video`, `/verificar` e `/ver-no-celular`, os hooks de deploy e os scripts
de conferência. Você não precisa lembrar de nenhuma delas: cada etapa diz quando entra cada uma. Siga a ordem e pule uma
etapa só com motivo, dito em uma linha. As travas da constituição não mudam.

## Escolha o modo

| Modo | Quando | O que muda |
|---|---|---|
| **Site novo** | Cliente fechou, ou é peça da Horus | Todas as etapas |
| **Esboço para reunião** | Lead com reunião marcada, prazo de 24h | Pesquisa com 2 referências, sem comps, publicado protegido, a reunião vende |
| **Repaginar** | O site existe e precisa de nova cara ou de conversão | A etapa 1 vira a auditoria (`references/auditar-site-existente.md`) e o estudo de 2 concorrentes |
| **Ajuste pontual** | Mudar texto, foto, seção | Fora do fluxo: commit de antes, edição direta, etapas 5 e 6 |

## 0. Contexto e material

- O objetivo em uma linha: o que o site vende, para quem, e a ação principal. Se o pedido literal não chega lá (o cliente
  pediu site e o problema é o Google), diga antes de construir (`/diagnosticar`).
- Abra o dossiê (`clientes/<nome>/`, começando pelo `CLAUDE.md`), a ficha no Hounder, o `briefing.md` e a `marca.md`.
  Não existem: monte o mínimo com o que se sabe e marque `[FALTA]`. Cliente novo: a `/novo-projeto` cria a pasta.
- Conselho na tabela de `clientes/README.md`? Releia a régua dele. O compliance trava a entrega.
- Material real: logo, fotos, avaliações, horário e endereço. Vêm da ficha do Google (Playwright), do Instagram (Chrome
  do Marcelo) e do site antigo. Antes de deixar um `[FALTA]`, procure nesses três e no Hounder.
- Peça pronta antes de gerar: site do mesmo segmento já feito pela casa (`portfolio/`, `templates/sites/`, as pastas
  arquivadas em `clientes/README.md`) e o acervo (`kit-buscar`).

**Sai quando:** objetivo, ação principal e lista do material real (com o que falta) estão escritos.

## 1. Pesquisa

1. `referencias/sites/README.md`: já existe teardown do segmento? Reuse, não refaça.
2. Ache de 3 a 5 concorrentes reais na praça do cliente, com a mesma anatomia (clínica com equipe estuda clínica com
   equipe). Firecrawl ou busca; Playwright quando o Firecrawl falhar.
3. Estude cada um com a `/estudar-site`. Cada um vira teardown em `referencias/sites/`.
4. Tempere com 1 ou 2 referências de padrão alto, das galerias de `_memoria/design/91-onde-estudar.md`. Galeria é tempero;
   a base é o concorrente.
5. Referência do Marcelo (link, print, Pinterest) passa pela `/estudar-site`. Print numerado e mockup são especificação:
   `references/do-mockup-ao-codigo.md`.

**Sai quando:** o padrão comum está escrito (o que se repete nas boas e por quê) e o que vai fazer este site ganhar
deles. Padrão ou antipadrão novo vira linha em `_memoria/design/` na hora.

## 2. Direção

- Leia `_memoria/design/00-anatomia.md`, `90-antipadroes.md` e `99-checklist.md`. Com formulário, botão ou bot, também o
  `50-copy-de-interface.md`; com animação, o `60-motion.md`. Os fundamentos `10` a `40` são consulta.
- **Estilo:** a `marca.md` do cliente vence. Sem marca e sem estilo nomeado, olhe o segmento em
  `_memoria/design/92-catalogo-de-estilos.md`, sugira 1 ou 2 e pergunte. Um estilo por peça.
- **Cor e tipo:** paleta por papel e contraste medido (`kit-cor` ajuda). Licença de fonte com o `kit-tipo`, sempre: site
  de marca paga por tipo.
- **O plano:** cor, tipo, layout, elemento-assinatura, ordem das seções e o texto de cada uma (real, ou `[FALTA]`).
- **O passe duplo:** ataque o plano com "eu chegaria aqui em qualquer cliente desse segmento?". Onde a resposta for sim,
  é genérico: revise antes de abrir o editor.
- **Comps no ChatGPT** (opcional): quando a direção é nova, o cliente é exigente ou o Marcelo quer ver antes, gere uma
  imagem por seção e mostre antes do HTML (`references/comps-no-chatgpt.md`). É o mesmo "esboço aprovado antes do slide"
  do carrossel, e corta rodada de ajuste.

**Sai quando:** o plano passou no passe duplo e, se houve comps, o Marcelo aprovou.

## 3. Construção

- Pasta: `clientes/<nome>/site/` (esboço de lead: `clientes/_prototipos/<nome>/`). HTML e CSS sem build, como a casa entrega.
- Peça do acervo antes de código do zero (`kit-buscar`). Movimento com o arsenal de `_biblioteca/motion/` e a régua do
  `60-motion.md`; rolagem com vídeo quadro a quadro em `_biblioteca/motion/scrollcraft/`; cena 3D pesada passa pelo
  `kit-otimizar-3d`.
- Com mockup ou comps aprovados, siga a imagem à risca (`references/do-mockup-ao-codigo.md`): o erro comum é o código
  sair genérico perto da imagem.
- Enquanto constrói: dado que falta vira `[FALTA: ...]`; nada de travessão como separador na copy; em cliente regulado,
  cada frase passa pelo compliance antes de existir; IA nunca no objeto que o cliente vende. Os hooks do impeccable
  apontam contraste e fonte pequena a cada edição: corrija, não dispense.
- Antes de cada rodada grande de mudança, commit de antes (`git commit -m "antes: <rodada>"`), nunca pasta de cópia.

**Sai quando:** todas as seções do plano existem, com o material real no lugar ou `[FALTA]` marcado.

## 4. Conferência

1. `node .claude/skills/verificar/scripts/conferencia-no-ar.cjs "file:///<caminho>/site/index.html" --saida saidas/conferencia-<nome>`.
   Ele abre em 360, 390, 768 e 1440, rola até o fim e aponta: erro de console, imagem quebrada, rolagem lateral, texto
   saindo da tela, `[FALTA]`, travessão, lorem, bastidor e link sem alvo. Depois, abra os prints de 390 e 1440 e olhe
   seção por seção.
2. Detector: `npx --yes impeccable@4.8.2 detect "clientes/<nome>/site"` (saída 0 limpo, 2 achou). Regra de
   acessibilidade se corrige; dispensa só com `--reason` em `.impeccable/config.json`.
3. `_memoria/design/99-checklist.md` e a varredura de `90-antipadroes.md`.
4. Ponto fraco que o olho e o detector acharam: `/impeccable` (critique, audit ou polish) no trecho.
5. Animação ou rolagem com efeito: grave e critique com a `/assistir-video` (`watch-skill loop start`).
6. A régua: ponha o site ao lado dos concorrentes da etapa 1 e escreva, em três linhas, onde ganha e onde ainda perde.
   Perde no que importa: volte à etapa que resolve.

**Sai quando:** detector limpo (ou exceção com motivo), conferência sem problema aberto e a comparação escrita. Item
que não rodou nesta mensagem é "não verificado", nunca ok.

## 5. Publicação

- Esboço e site montado vão para a Vercel no fim, com o link na resposta, sem esperar pedido. Cliente regulado sobe
  protegido até o compliance liberar. Domínio do cliente: `publicar-dominio` da pasta dele, quando existir.
- Zip só por `python zipfile` (o hook `guarda` barra o `Compress-Archive`). O `guarda` também varre os termos vetados do
  conselho antes do deploy, e o `conferir-deploy` testa cada arquivo que a página publicada chama.
- No ar, rode de novo a `conferencia-no-ar.cjs` na URL, com `--fora` para o que não pode estar publicado. Confira o
  WhatsApp e o e-mail que ela lista contra o Hounder.
- O Marcelo revisa no celular pelo link, ou pela `/ver-no-celular` antes de publicar.

**Sai quando:** o link está na resposta e a conferência no ar está limpa.

## 6. Entrega e depois

- Hounder: nota do que foi entregue, próxima ação e tarefa com data (`hd_salvar_tarefa`).
- A mensagem com o link passa pela `/prospeccao`; quem manda é o Marcelo.
- Entrega final ao cliente: `references/entrega.md` (avaliação no Google e autorização de case no mesmo dia, acessos e o
  que medir em 30 dias).
- Caso fechado ou rodada longa: `/atualizar` para a retrospectiva. Correção de design do Marcelo vira linha em
  `_memoria/design/90-antipadroes.md` com o porquê, na hora.

## Referências desta skill

| Arquivo | Quando abrir |
|---|---|
| `references/auditar-site-existente.md` | Modo repaginar e ajuste de site que já existe |
| `references/do-mockup-ao-codigo.md` | Quando houver mockup, print numerado ou comps aprovados |
| `references/comps-no-chatgpt.md` | Etapa 2, quando valer mostrar a direção em imagem antes do HTML |
| `references/entrega.md` | Etapa 6, entrega ao cliente |
