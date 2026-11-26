---
name: novo-projeto
description: Abre cliente que fechou (contrato, entrada, acessos, a foto do antes, a pasta e o Hounder) ou a pasta de um lead ou projeto novo, no lugar certo do mapa. Use em "fechou", "novo cliente", "novo projeto", "abre a pasta do", "/novo-projeto".
---

# Novo projeto

**Objetivo:** o trabalho novo nasce no lugar certo, com o contexto que o próximo Claude precisa, e o Hounder bate com a
pasta desde o primeiro dia. **Pronto quando:** a pasta existe com o `CLAUDE.md`, está na tabela de `clientes/README.md`
(ou no README da pasta dela) e no Hounder com o `pasta_repo`.

## Onde nasce

| O que é | Onde |
|---|---|
| Cliente que fechou | `clientes/<nome>/` (lead que fecha sai de `_leads/` ou `_prototipos/` para cá) |
| Lead em estudo | `clientes/_leads/<nome>/` |
| Esboço para reunião com lead | `clientes/_prototipos/<nome>/` |
| Ferramenta interna, produto, conteúdo da Horus | `ferramentas/<nome>/`, `produtos/<nome>/`, `marketing/` (o mapa do `README.md` da raiz) |

Pasta nova na raiz do repositório não existe sem entrar antes no mapa do `README.md`: o hook `lugar` barra. Nome da
pasta em minúsculas, com hífen e sem acento (`debora-reis`, `mb-barbearia`). Já existe pasta com esse nome: avise e
pergunte se é para usar a mesma.

## A pasta

- `CLAUDE.md`: no topo, o estado em três linhas (o que é, onde está, o próximo passo) e as travas do cliente; depois,
  "Onde está cada coisa". Herda tudo da raiz: não copie tom, regras nem contexto da agência.
- `briefing.md`: o negócio, o objetivo, o público, a ação principal e o que foi combinado (escopo e preço decididos pelo
  Marcelo). O que não se sabe vira `[FALTA]`.
- `marca.md`: cor, fonte, logo e tom do cliente, com a fonte de cada um. Sem marca definida, diga isso no arquivo.
- Subpasta só para entrega que existe (`site/`, `seo/`, `anuncios/`). Nada "para organizar depois".
- A linha na tabela de `clientes/README.md`, com o conselho quando o setor é regulado: é dela que o hook `guarda` tira a
  varredura de termos vetados.

## Cliente que fechou: o roteiro de entrada

Nasceu da tarefa do plano "Checklist de onboarding de cliente (contrato, entrada, acessos, foto do antes)".

- [ ] **Contrato:** `templates/contrato-padrao.md` com o escopo e o preço combinados. CPF, endereço e contrato assinado
      ficam em `_gestao/`, fora do Git. O envio é do Marcelo.
- [ ] **Entrada:** só conta quando cai na conta. Caiu: `hd_registrar_financeiro`. Combinada e não caída é pendência, com
      data.
- [ ] **Acessos:** perfil do Google, Instagram, domínio, hospedagem e o que o serviço pedir. Diga no dossiê quem tem cada
      acesso; senha nunca vai para o repositório nem para o chat.
- [ ] **A foto do antes** (o marco zero, para provar o resultado depois): posição no Maps e na busca, nota e número de
      avaliações, seguidores, site atual e o que as IAs respondem sobre o negócio. Vai para `clientes/<nome>/marco-zero.md`,
      com a data e os prints.
- [ ] **Hounder:** relação cliente, estágio Ganho, o negócio com o valor, o `pasta_repo` e as primeiras tarefas com data,
      incluindo a de medir em 30 dias.
- [ ] **O primeiro passo da entrega:** site pela `/criar-site`, Google pela `/seo`, anúncio pelo manual de `_memoria/trafego/`.

## Fechar

Diga o que foi criado, o que ficou `[FALTA]` e qual é o próximo passo. Lembre o Marcelo de abrir o terminal na raiz do
`HorusOS`: o `CLAUDE.md` da pasta do cliente carrega quando o trabalho mexe nela.
