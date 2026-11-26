---
name: verificar
description: Verificação obrigatória antes de declarar qualquer trabalho pronto, entregue ou funcionando. Roda o checklist real (arquivo existe, site abre, dado confere, compliance passou) e reporta com evidência. Use antes de dizer "está pronto", quando o Marcelo pedir "confere", "valida isso", "/verificar", ou antes de qualquer entrega ir pro cliente.
---

# Verificar

Portado de `verification-before-completion` (mega-brain).

> **Declarar trabalho completo sem verificar não é eficiência, é desonestidade.**

## A lei

```
NENHUMA DECLARAÇÃO DE "PRONTO" SEM EVIDÊNCIA FRESCA DE VERIFICAÇÃO
```

Se você não rodou a checagem **nesta mensagem**, não pode dizer que passou.

## O portão

Antes de declarar qualquer status ou expressar satisfação:

1. **Identificar:** que checagem prova essa afirmação?
2. **Executar:** rodar a checagem inteira, agora, não de memória
3. **Ler:** o resultado completo, não a primeira linha
4. **Confrontar:** o resultado confirma mesmo a afirmação?
   - Não → declarar o estado real, com a evidência
   - Sim → declarar, com a evidência
5. **Só então** afirmar

Pular passo é mentir, não é economizar tempo.

## O que cada afirmação exige aqui

| Afirmação | Prova exigida | Não serve |
|---|---|---|
| "O site está pronto" | Detector rodado (abaixo) + checklist de `_memoria/design/99-checklist.md` + varredura de antipadrões | "Ficou bom" |
| "Está no ar" | URL aberta e carregando, não só deploy disparado | "Fiz o push" |
| **"Pronto para mandar o link"** | `node .claude/skills/verificar/scripts/conferencia-no-ar.cjs <url> --fora <backup>/` com saída `0`, prints olhados seção por seção, e as miniaturas, a `og:image` e as capas refeitas depois da última mudança. O script foi validado contra uma página com 11 defeitos plantados (15/10/2026) | "Abri a home no 1440" |
| "Passa no compliance" | Varredura de `_conselho/cargos/compliance.md`, item por item | "Não tem nada demais" |
| "As imagens estão ok" | Peso conferido e formato WebP no tamanho de exibição | "Converti" |
| "Não tem dado inventado" | Cada número e afirmação com fonte, placeholder marcado onde falta | "Usei o briefing" |
| **"Os contatos estão certos"** | **Telefone, WhatsApp e endereço conferidos contra fonte que o cliente controla (print do perfil dele, mensagem dele) + mensagem de teste enviada ao número que está no código** | "O Marcelo passou", "está no briefing" |
| "O texto está aprovado" | Aprovação do Marcelo ou do cliente, registrada | "Ficou alinhado com a marca" |
| "O arquivo foi criado" | Arquivo lido de volta ou listado | "Salvei" |
| "O relatório está certo" | Número batendo com a plataforma de origem | "Puxei os dados" |

## Detector de design (obrigatório em qualquer entrega de site)

Antes de dizer que um site está pronto, rodar:

```
npx --yes impeccable@4.8.2 detect "clientes/<nome>/site"
```

O `node .claude/skills/impeccable/scripts/detect.mjs` local deu "limpo" num arquivo sabidamente
ruim em 09/09 e de novo em 14/10/2026: só vale depois de validado contra um arquivo ruim
(ver `_memoria/design/90-antipadroes.md`).

É um programa, não uma leitura. Roda tenha o Claude lido `_memoria/design/` ou
não, e é por isso que ele existe: a memória de design depende de o modelo lembrar
de abrir o arquivo, o detector não depende de nada.

> **Versão:** a 3.4.0 ficou pra trás em 08/08/2026. Ela acusava
> `flat-type-hierarchy` em 6 das 10 páginas da Aion, e era **falso positivo**:
> corrigido na 3.5.0, que roda as mesmas páginas limpo. Se voltar a aparecer
> `flat-type-hierarchy` num site que não mudou, conferir a versão antes de mexer
> na tipografia.

**Como ler o resultado:**

| Saída | Significa |
|---|---|
| código de saída `0` | nenhum antipadrão encontrado |
| código de saída `2` | achou antipadrão. **Não é erro do comando**, é o resultado |
| erro de rede / comando não encontrado | **não verificado**. Declarar como não verificado, nunca como ok |

Cada achado vem com arquivo, linha, regra e o porquê. Três destinos possíveis, e
só três:

1. **Corrigir.** O padrão em tudo que é acessibilidade (`low-contrast`,
   `undersized-ui-text`, `tiny-text`, `skipped-heading`) e em performance
   (`layout-transition`). Esses não se discutem.
2. **Dispensar com motivo registrado**, quando a regra briga com uma decisão
   deliberada e documentada:
   ```
   npx --yes impeccable@4.8.2 ignores add-value <regra> "*" --file "clientes/<nome>/**" --reason "<por que, e onde a decisão está escrita>"
   ```
   Dispensa sem `--reason` não é dispensa, é varrer pra debaixo do tapete.
3. **Escalar pro Marcelo**, quando não está claro se é erro ou escolha.

**O que o detector NÃO cobre**, e continua sendo trabalho do checklist e do olho:
peso de imagem e WebP, favicon e `og:image`, `schema.org`, compliance de CFO e
CFP, dado inventado, e a estrutura de seções do `00-anatomia.md`. O detector pega
mecânica, não pega mentira nem estratégia.

**Exceções ativas** ficam em `.impeccable/config.json`, versionado de propósito
pra que o motivo de cada uma fique visível. Ver com
`npx --yes impeccable@4.8.2 ignores list`.

## Sinais de que você está prestes a violar

- Usando "deve estar", "provavelmente", "acho que ficou"
- Comemorando antes de conferir ("Pronto!", "Perfeito!")
- Confiando em resultado de outra etapa sem olhar
- Verificando parte e concluindo pelo todo
- Pensando "só dessa vez", ou querendo encerrar por cansaço

## Como reportar

```
VERIFICADO:
✅ {item} — evidência: {o que foi conferido e o que apareceu}
✅ {item} — evidência: {...}
❌ {item} — estado real: {o que está errado}
⏭️ {item} — não verificável aqui: {por quê, e quem verifica}

CONCLUSÃO: {pronto / pronto com pendência / não pronto}
```

Item que **não dá** pra verificar (mobile por print, por exemplo, que o headless
daqui não alcança) é declarado como não verificado. Nunca é declarado como ok.

## Antes de fechar: o aprendizado subiu?

Se nesta entrega o Marcelo corrigiu algo, ou você descobriu um padrão que vale para
**outros clientes** e não só para este, a correção não pode morrer aqui. Uma pergunta
antes de encerrar: **isso que aprendi vale para o próximo cliente?**

- Se vale → subir na hora para a memória da agência: design em
  `_memoria/design/90-antipadroes.md`, carrossel/post em
  `_memoria/conteudo/90-antipadroes.md`, jeito de interpretar o pedido do Marcelo ou
  regra de processo em `CLAUDE.md` ou `_memoria/preferencias.md`. Sempre com o porquê
  e a data de origem.
- Se é só deste cliente → fica no `CLAUDE.md` dele.

Correção que fica só no chat volta como erro na próxima sessão. A `/atualizar` faz a
varredura periódica dessa promoção; aqui é o gatilho no calor da entrega.

## Portão de valor (diagnóstico, estratégia, proposta e recomendação)

O detector e o checklist pegam defeito. Este portão confere se a resposta vale a decisão. Rode antes de entregar
qualquer diagnóstico, estratégia, proposta ou recomendação.

| Pergunta | Prova exigida | Não serve |
|---|---|---|
| Respondi o objetivo por trás do pedido? | A recomendação diz que problema do negócio ela resolve | "Fiz o que foi pedido" |
| Questionei a premissa quando havia motivo? | A premissa conferida contra o dossiê, o Hounder ou a pesquisa | Aceitar o pedido sem olhar o contexto |
| Comparei caminhos de verdade diferentes? | Dois ou três, um fora do que a casa já vende, com impacto, viabilidade e risco | Três versões da mesma ideia |
| Pesquisei o que mudava a resposta? | Cada fato externo com fonte; o que não precisei pesquisar, com o porquê | Pesquisa que não muda nada, ou nenhuma quando o fato era decisivo |
| Separei o que é do Marcelo? | Preço, escopo, gasto e envio marcados como decisão dele, com a recomendação pronta | Decidir por ele, ou devolver cardápio |
| Disse o que falta saber? | O que falta e como descobrir | Esconder a incerteza |

Reporte junto com a parte de defeito:

```
VALOR:
✅ {pergunta} — evidência: {...}
❌ {pergunta} — o que falta: {...}
```

## Regra final

Pendência declarada é trabalho profissional. Pendência escondida atrás de "está
pronto" é o que faz o cliente descobrir sozinho, e aí não é mais erro técnico,
é confiança quebrada.
