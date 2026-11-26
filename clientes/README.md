# Clientes

Uma pasta por cliente, autossuficiente: `CLAUDE.md` (o dossiê, comece pelo topo), `briefing.md`, `marca.md` e as
entregas. O estado do dia (estágio, próxima ação, mensagens, valores) mora no Hounder (`hd_empresa`), que regrava o
`MENSAGENS.md` da pasta. As travas permanentes de cada cliente estão no `CLAUDE.md` da raiz e valem sempre.

| Pasta | Negócio | Conselho |
|---|---|---|
| `aion-psicologia/` | Clínica de psicologia, Itaigara | CFP |
| `amparo-flores/` | Floricultura desde 1972, Largo da Graça | |
| `debora-reis/` | Arquiteta de interiores, Barra | CAU |
| `dr-giovanni-nascimento/` | Implantodontia (ex-cliente desde 27/08/2026; histórico) | CFO |
| `grao-da-serra/` | Café torrado, Brejões/BA | |
| `leal-oral-clinic/` | Odontologia estética, Caminho das Árvores | CFO |
| `mayara-barros/` | Psicologia, arte e filosofia (não pagante) | CFP |
| `mb-barbearia/` | Barbearia no Calabar | |
| `mullsanni-performance/` | Oficina de performance, Lauro de Freitas | |
| `paralela-film/` | Película, estética e som automotivo, Av. Paralela | |
| `permita-se-fitness/` | Estúdio multimodalidade, Boca do Rio | |
| `sates-saude/` | Odontologia domiciliar | CFO |
| `washington-daablio/` | Mentoria de massagem ("Delano") | |

## Quem ainda não é cliente

- `_leads/`: lead em estudo, uma pasta por lead (`_leads/prints/` guarda prints soltos de prospecção).
- `_prototipos/`: site montado para reunião com lead. Não fechou: vira template sem as fotos do lead.

## Regras da pasta

- Cliente novo: `/novo-projeto` cria a pasta com `briefing.md` e `marca.md`, e a pasta entra no Hounder
  (`pasta_repo`) para o `MENSAGENS.md` cair no lugar certo.
- Lead que fecha sai de `_leads/` ou `_prototipos/` para `clientes/<nome>/`, e o `pasta_repo` muda no mesmo dia.
- CPF, endereço e contrato de cliente ficam em `_gestao/`, fora do Git.
