# Clientes

Uma pasta por cliente ou lead com trabalho em andamento. O `CLAUDE.md` é o dossiê (comece pelo topo), com
`briefing.md`, `marca.md` e as entregas. O estado do dia (estágio, próxima ação, mensagens, valores) mora no Hounder
(`hd_empresa`), que regrava o `MENSAGENS.md` da pasta. As travas permanentes estão no `CLAUDE.md` da raiz.

| Pasta | Negócio | Conselho |
|---|---|---|
| `aion-psicologia/` | Clínica de psicologia, Itaigara | CFP |
| `debora-reis/` | Arquiteta de interiores, Barra | CAU |
| `grao-da-serra/` | Café torrado, Brejões/BA | |
| `mayara-barros/` | Psicologia, arte e filosofia (não pagante) | CFP |
| `mb-barbearia/` | Barbearia no Calabar | |
| `paralela-film/` | Película, estética e som automotivo, Av. Paralela | |
| `permita-se-fitness/` | Estúdio multimodalidade, Boca do Rio | |
| `_leads/clinica-michele-oliveira/` | Centro de saúde e beleza, Horto Florestal | CRBM |
| `_leads/remox-brasil/` | Remoção de tatuagem a laser, Caminho das Árvores | CFM |
| `_prototipos/wagner-antunes/` | Jubarte Projetos, arquitetura | CAU |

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
- **Cliente que sai** (ficha removida do Hounder, perdido ou encerrado): a pasta sai e ganha uma linha em "Arquivadas".
  Antes, a lição que vale para a casa sobe para `_memoria/` (a varredura do `/atualizar`).
- CPF, endereço e contrato de cliente ficam em `_gestao/`, fora do Git.

## Arquivadas

Saíram do repositório em 25/11/2026, quando a ficha já não estava no Hounder. Tudo continua no Git. Para trazer uma de
volta, inteira: `git checkout a291f22 -- clientes/<pasta>`. As travas do cliente voltam junto, no `CLAUDE.md` dela.
Site pronto de um segmento serve de ponto de partida na `/criar-site`.

| Pasta | O que tinha | Por que saiu |
|---|---|---|
| `amparo-flores/` | Loja de floricultura com 7 páginas, carrinho e pedido pelo WhatsApp | O Varo não respondeu mais (15/10) |
| `dr-giovanni-nascimento/` | Site de implantodontia (quatro versões de home) e a lista de referências de odontologia | Ex-cliente desde 27/08 |
| `leal-oral-clinic/` | Preparo da R1 e o caso do agente de atendimento (Icarus) | "Não vai começar agora" (15/10) |
| `mullsanni-performance/` | Site de oficina de performance e o dossiê de prospecção | Barrado no gatekeeper (15/09) |
| `sates-saude/` | Playbook e o perfil do Google montado sem custo | Sem retorno depois do perfil (15/10) |
| `washington-daablio/` | Dossiê, pós-reunião e a proposta da mentoria "Delano" | Não fechou (06/09) |
| `_prototipos/casa-verona/` | Protótipo de espaço de eventos | Recusou em 24/09 |
| `_prototipos/spaco-saude/` | Esboço de clínica odontológica (CFO) | Recusou em 15/10 |
| `debora-reis/versoes/` | As 14 cópias do site antes de cada rodada (57 MB) | O Git já guarda cada versão |
