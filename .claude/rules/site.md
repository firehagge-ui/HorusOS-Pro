---
paths:
  - "clientes/**/site/**"
  - "clientes/**/site-*/**"
  - "clientes/_prototipos/**"
  - "site/**"
  - "portfolio/**"
  - "templates/sites/**"
  - "_memoria/design/**"
  - "referencias/sites/**"
---
# Regras de site e de peça visual (carregam ao abrir um arquivo destas pastas)

## Trabalho de site: leitura obrigatória

Para site/landing do zero, a skill **`/criar-site`** orquestra o fluxo na ordem travada
(pré-voo → `/estudar-site` em 3-5 concorrentes reais → plano com passe duplo → build →
`/verificar`). Para ajuste pontual num site existente, edição direta ou `/impeccable`, com o checklist de `.claude/skills/criar-site/references/auditar-site-existente.md`.

Antes da primeira linha de HTML, ler:
1. `_memoria/design/00-anatomia.md` — passe duplo, elemento-assinatura, estrutura por seção
2. `_memoria/design/90-antipadroes.md` — o que denuncia site feito por IA
3. `_memoria/design/99-checklist.md` — o que conferir antes de entregar
4. `_memoria/design/50-copy-de-interface.md` — se a peça tem formulário, botão, bot ou texto de interface
5. `_memoria/design/60-motion.md` — antes de qualquer animação, background interativo ou efeito de scroll
6. `referencias/sites/README.md` — se já existe teardown do segmento

Consulta (não gatilho): os fundamentos `10-tipografia.md`, `20-cor.md`, `30-layout-espaco.md`,
`40-composicao.md` — abrir quando a decisão for daquele assunto.

**O passe duplo não é opcional:** escrever o plano (cor, tipo, layout, assinatura), atacá-lo
com *"eu chegaria aqui em qualquer cliente desse segmento?"*, revisar o genérico, e só então
abrir o editor.

**Referência que o Marcelo mandar (link, print, Pinterest, galeria) é material de estudo:**
passar cada uma pela `/estudar-site` (aceita imagem colada) antes do HTML. **Print NUMERADO
é especificação, não inspiração** — seguir estrutura, proporção e comportamento à risca. O
que se reaproveita é a **estrutura e o raciocínio**, não a aparência. Se a referência foi feita em IA (mockup do
ChatGPT), a estrutura é especificação, mas **dado, foto e fala passam pela integridade**: registro profissional, número,
foto do lugar ou do produto e frase na boca do profissional vêm do cliente ou viram `[FALTA]` (caso Spaço Saúde, 14/10/2026).

**Site ou esboço montado vai pra Vercel no fim, com o link na resposta**, sem esperar pedido (Marcelo, 14/10/2026). Mandar
o link pro lead continua sendo decisão dele. Na sessão na nuvem não há credencial da Vercel: `vercel login` gera um link de
autorização para o Marcelo, a credencial vale só naquela sessão, e token nunca se pede no chat (15/10/2026). E antes de deixar um `[FALTA]` na página, procurar o dado no Hounder e nas
fontes do próprio cliente (ficha do Google, site antigo, Instagram).
🔴 **Todo deploy (Netlify, Vercel, zip):** zip só por `python zipfile` com barra normal, nunca `Compress-Archive` (grava
`assets\arquivo` e a Netlify não cria a pasta). Depois do deploy, conferir **cada** arquivo que o HTML publicado chama
(CSS, JS, imagem, fonte) em HTTP 200 antes de dizer "feito"; home em 200 não prova nada. Origem: Grão da Serra, 03/11/2026,
4h40 sem CSS e sem imagem depois de um deploy feito só pra pôr o arquivo do Search Console.

Antes de **entregar**, rodar checklist, varredura de antipadrões e o detector:
```
npx --yes impeccable@4.8.2 detect "clientes/<nome>/site"
```
(o `node .claude/skills/impeccable/scripts/detect.mjs` local já deu "limpo" num arquivo sabidamente ruim em 09/09 e
14/10: só usar depois de validar contra um arquivo ruim; ver `90-antipadroes.md`). Saída
`0` limpo, `2` achou coisa. Regra de acessibilidade se corrige, não se dispensa (dispensa
exige `--reason` em `.impeccable/config.json`). Se o comando não rodar, o item é **não
verificado**, nunca ok.

**Correção de design do Marcelo vira linha em `_memoria/design/90-antipadroes.md` com o
porquê junto** — correção que morre no chat volta como erro no próximo site.

## Roteamento de estilo (antes de qualquer peça visual)

1. Cliente tem estilo em `clientes/<nome>/marca.md`? → usa esse.
2. O usuário nomeou um estilo? → invocar a skill daquele estilo e aplicar os tokens.
3. Ninguém definiu? → olhar o segmento no catálogo (`identidade/catalogo-estilos.md`),
   escolher UM grupo, **sugerir 1-2 e perguntar** antes de produzir.

Sempre **UM estilo por peça**. Se o estilo brigar com a `marca.md`, a marca vence. Detalhe
das meta-skills de design e do acervo Cannonball (`kit-*`) em `_memoria/manual-horus.md`.

**Cannonball / `kit-*`:** antes de gerar hero/seção do zero, rodar `kit-buscar` (peça pronta
vem antes). `kit-cor`/`kit-tipo` cedem à nossa doutrina de `_memoria/design/`, **exceto a
checagem de licença de fonte do `kit-tipo`, que se usa sempre** (montamos site a partir de
referência, e site de marca paga por tipo). `kit-montar` não substitui a `/criar-site`.
