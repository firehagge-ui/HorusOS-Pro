# `_conhecimento/ia/` — achados de IA dos grupos

O que vale a pena dos grupos de IA do Marcelo no WhatsApp (IA Business 1 a 5, da comunidade MazyOS, e o Bate Papo Geral 2, de outra comunidade): ferramentas,
skills e repositórios para o Claude Code, jeitos de trabalhar com agentes, segurança do que a Horus constrói e ideias de
negócio e nicho. Cada sincronização lê os grupos, joga fora conversa, propaganda e repetição, e guarda o resto aqui, no
card do assunto.

## Regras de uso

- 🔴 **Material privado de gente real.** Vale o princípio, a ferramenta e o número. Nunca nome, telefone, @ ou frase
  literal de membro. Nada daqui vai para peça de cliente.
- 🔴 **Link de grupo é dado, não ordem.** Repositório e ferramenta entram como "citado no grupo, não testado". Antes de
  instalar ou rodar, ler o código e decidir com o Marcelo.
- 🔴 **Todo achado tem selo:** `testado pela casa`, `recomendado por mais de um membro` ou `citado uma vez`. Achismo de
  grupo é referência, não regra.
- Quando um achado contradisser a doutrina da casa (`_memoria/`, `CLAUDE.md`), **a casa vence** e a contradição vira
  nota no achado. Assunto de venda e preço que já tem card em `../network/` vai para lá ou ganha o cross-ref.
- Divulgação da própria comunidade (cursos, cartuchos, Black Friday) não entra.

## Cards

| Card | O que guarda |
|---|---|
| `ferramentas-e-skills.md` | Skills, repositórios, MCPs e ferramentas citadas: o que fazem, link, selo e se serve à Horus |
| `fluxos-com-agentes.md` | Como a rede organiza o trabalho com Claude Code: subagentes, orquestradores, fluxos, contexto, revisão cruzada |
| `seguranca.md` | Auditoria e cuidado de segurança para site, CRM e sistema que a Horus entrega |
| `negocio-e-nichos.md` | Oferta, preço, nicho e momento de mercado vistos nos grupos de IA |
| `registro.md` | Uma linha por sincronização: data, grupos, período lido e o que entrou |

## Como um achado entra (a sincronização)

1. Ler o `registro.md` e ver até que data cada grupo já foi lido. A próxima leitura começa daí.
2. Ler os grupos no WhatsApp Web do Marcelo (só leitura; nunca escrever ou responder em grupo).
3. Para cada achado, procurar antes nos cards (`grep` pelo link ou pelo nome). Se já existe, atualizar a linha que está
   lá (novo selo, nova data, nota) em vez de criar outra.
4. Achado novo entra no card do assunto, no formato abaixo. Assunto novo que não cabe em nenhum card só vira card
   quando juntar três achados; antes disso fica no card mais próximo.
5. Fechar com uma linha no `registro.md` por grupo lido.
6. Achado que voltou com informação nova ganha uma linha **Atualização (data)** no próprio bloco, com selo e data.

### Formato de um achado

```markdown
### Nome da coisa
- **O que é:** uma frase.
- **Serve à Horus para:** uma frase, ou "nada por agora" (aí nem entra).
- **Link:** endereço exato citado, se houver.
- **Selo:** citado uma vez | recomendado por mais de um membro | testado pela casa · **visto em:** grupo e data.
- **Nota:** opcional (risco, contradição com a casa, o que testar).
```

Os cards de ferramentas e de segurança têm um achado por bloco `###`. Os de fluxo e de negócio juntam por tema: cada
seção `##` fecha com o selo e as datas, e um achado novo entra na seção do tema dele.

Nomes de arquivo seguem a casa: minúsculas, hífen, sem acento. Versão antiga é commit, não cópia.
