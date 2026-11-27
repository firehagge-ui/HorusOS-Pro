# Clientes

Uma pasta por cliente ou lead com trabalho em andamento. O `CLAUDE.md` é o dossiê (comece pelo topo), com
`briefing.md`, `marca.md` e as entregas. O estado do dia (estágio, próxima ação, mensagens, valores) mora no Hounder
(`hd_empresa`), que regrava o `MENSAGENS.md` da pasta. As travas permanentes estão no `CLAUDE.md` da raiz.

| Pasta | Negócio | Conselho |
|---|---|---|
| `aion-psicologia/` | Clínica de psicologia, Itaigara | CFP |
| `debora-reis/` | Arquiteta de interiores, Barra | CAU |
| `grao-da-serra/` | Café torrado, Brejões/BA | |
| `mb-barbearia/` | Barbearia no Calabar | |
| `paralela-film/` | Película, estética e som automotivo, Av. Paralela | |
| `_leads/clinica-michele-oliveira/` | Centro de saúde e beleza, Horto Florestal | CRBM |

A coluna Conselho alimenta o hook `guarda`, que varre os termos vetados antes do deploy.

## Quem ainda não é cliente

- `_leads/`: lead em estudo, uma pasta por lead (`_leads/prints/` guarda prints soltos de prospecção).
- `_prototipos/`: site montado para reunião com lead.

## Regras da pasta

- **Cliente novo:** a `/novo-projeto` cria a pasta com `briefing.md` e `marca.md`, põe a linha nesta tabela e grava a
  pasta no Hounder (`pasta_repo`), para o `MENSAGENS.md` cair no lugar certo.
- **Lead que fecha** sai de `_leads/` ou `_prototipos/` para `clientes/<nome>/`, e o `pasta_repo` muda no mesmo dia.
- **Versão de antes de uma rodada** é um commit, nunca uma pasta de cópia (`versoes/`, `antes-*`). O Git guarda cada
  versão; a cópia dentro da pasta engorda o repositório e já subiu para o ar junto com o site.
- **Cliente ou lead que sai** (ficha removida do Hounder, perdido, encerrado ou parado): a pasta sai e ganha uma linha
  em "Arquivadas", com o commit de onde ela volta. Antes, a lição que vale para a casa sobe para `_memoria/` (a varredura
  do `/atualizar`), e a trava que só estava no `CLAUDE.md` da raiz vai para a linha dela. No Hounder, a ficha diz que a
  pasta saiu e como trazer de volta; o `pasta_repo` fica como está, porque o Farejador pula pasta que não existe.
- CPF, endereço e contrato de cliente ficam em `_gestao/`, fora do Git.

## Arquivadas

Tudo continua no Git. Para trazer uma de volta, inteira: `git checkout <commit> -- clientes/<pasta>`, com o commit da
linha. As travas do cliente voltam junto, no `CLAUDE.md` dela; a que só estava no `CLAUDE.md` da raiz está na linha.
Site pronto de um segmento serve de ponto de partida na `/criar-site`.

| Pasta | O que tinha | Por que saiu | Commit |
|---|---|---|---|
| `amparo-flores/` | Loja de floricultura com 7 páginas, carrinho e pedido pelo WhatsApp | O Varo não respondeu mais (15/10) | `a291f22` |
| `dr-giovanni-nascimento/` | Site de implantodontia (quatro versões de home) e a lista de referências de odontologia | Ex-cliente desde 27/08 | `a291f22` |
| `leal-oral-clinic/` | Preparo da R1 e o caso do agente de atendimento (Icarus) | "Não vai começar agora" (15/10) | `a291f22` |
| `mullsanni-performance/` | Site de oficina de performance e o dossiê de prospecção | Barrado no gatekeeper (15/09) | `a291f22` |
| `sates-saude/` | Playbook e o perfil do Google montado sem custo | Sem retorno depois do perfil (15/10) | `a291f22` |
| `washington-daablio/` | Dossiê, pós-reunião e a proposta da mentoria "Delano" | Não fechou (06/09) | `a291f22` |
| `_prototipos/casa-verona/` | Protótipo de espaço de eventos | Recusou em 24/09 | `a291f22` |
| `_prototipos/spaco-saude/` | Esboço de clínica odontológica (CFO) | Recusou em 15/10 | `a291f22` |
| `debora-reis/versoes/` | As 14 cópias do site antes de cada rodada (57 MB) | O Git já guarda cada versão | `a291f22` |
| `mayara-barros/` | Instagram @universpsiquee na direção "Galeria": estratégia, post #1, o rascunho do #2 e o projeto do ChatGPT. Travas: CFP, sem depoimento em nenhum formato, CRP visível, sem carrossel por IA | Parada desde outubro; o Marcelo pediu para tirar (26/11) | `3dd43f4` |
| `permita-se-fitness/` | Kit do perfil no Google e a lista de sites de academia. Trava: sem promessa de resultado físico | Parada desde agosto; o Marcelo pediu para tirar (26/11) | `3dd43f4` |
| `_leads/remox-brasil/` | Estudo de 23/10 para o site institucional (CFM) | Nunca chamou; perdido no Hounder (26/11) | `3dd43f4` |
| `_prototipos/wagner-antunes/` | Proposta de setup e mensalidade da Jubarte Projetos (23/11) e as mensagens (CAU) | O Wagner parou de responder; perdido no Hounder (26/11) | `3dd43f4` |
