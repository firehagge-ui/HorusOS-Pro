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
  - "referencias/inspiracoes/**"
---
# Regras de site e de peça visual (carregam ao abrir um arquivo destas pastas)

**O fluxo é a `/criar-site`**, em etapas: contexto e material, pesquisa, direção, construção, conferência, publicação e
entrega. Ela tem os modos site novo, esboço para reunião, repaginar e ajuste pontual. Estas regras valem em qualquer
mexida num site, inclusive no ajuste pontual fora do fluxo.

**Antes da primeira linha de HTML:** `_memoria/design/00-anatomia.md`, `90-antipadroes.md` e `99-checklist.md`; com
formulário, botão ou bot, o `50-copy-de-interface.md`; com animação, o `60-motion.md`; e o `referencias/sites/README.md`,
para o teardown do segmento. Os fundamentos `10` a `40` são consulta. O passe duplo não é opcional: escreva o plano,
ataque com "eu chegaria aqui em qualquer cliente desse segmento?" e revise o genérico antes do editor.

**Referência que o Marcelo mandar** (link, print, Pinterest) passa pela `/estudar-site`. Print numerado e mockup são
especificação: siga a estrutura à risca (`.claude/skills/criar-site/references/do-mockup-ao-codigo.md`). Dado, foto e
fala passam pela integridade: registro, número, foto do lugar ou do produto e frase do profissional vêm do cliente ou
viram `[FALTA]` (caso Spaço Saúde, 14/10/2026). Antes de deixar um `[FALTA]`, procure no Hounder, na ficha do Google, no
site antigo e no Instagram.

**Versão de antes é commit.** Antes de uma rodada grande, `git commit -m "antes: <rodada>"`. Pasta de cópia (`versoes/`,
`antes-*`) dentro do site engorda o repositório e já subiu para o ar junto com ele.

**Publicação.** Site ou esboço montado vai para a Vercel no fim, com o link na resposta, sem esperar pedido; mandar o
link para o lead é decisão do Marcelo. Na sessão na nuvem, `vercel login` gera um link de autorização para ele; token
nunca se pede no chat. Zip só por `python zipfile`: o hook `guarda` barra o `Compress-Archive` e varre os termos vetados
do conselho antes do deploy de cliente regulado. O hook `conferir-deploy` testa cada arquivo que a página publicada chama;
"feito" só com todos em 200.

**Antes de entregar:** `conferencia-no-ar.cjs` (da `/verificar`) no arquivo local e depois na URL, o detector
`npx --yes impeccable@4.8.2 detect "clientes/<nome>/site"` (saída 0 limpo, 2 achou; dispensa só com `--reason` em
`.impeccable/config.json`), o checklist e a varredura de antipadrões. Se o comando não rodou, o item é "não verificado".

**Correção de design do Marcelo** vira linha em `_memoria/design/90-antipadroes.md` com o porquê, na hora.

**Estilo.** A `marca.md` do cliente vence. Estilo nomeado pelo Marcelo se acha em `_memoria/design/92-catalogo-de-estilos.md`
(vocabulário de direções, não skills) e se traduz em tokens no plano. Ninguém definiu: sugira 1 ou 2 do segmento e
pergunte. Um estilo por peça.

**Acervo Cannonball (`kit-*`).** Antes de gerar hero ou seção do zero, `kit-buscar`: peça pronta vem antes. `kit-cor` e
`kit-tipo` cedem à doutrina de `_memoria/design/`, exceto a checagem de licença de fonte do `kit-tipo`, que vale sempre.
`kit-montar` não substitui a `/criar-site`.
