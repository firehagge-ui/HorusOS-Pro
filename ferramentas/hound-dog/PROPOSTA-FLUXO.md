# Proposta: tela "Fluxo" (funil + automações), 15/11/2026

> Esperando a decisão do Marcelo. Tarefa no Hounder: "Decidir a tela de fluxo do Hounder (funil e automações juntos
> ou separados)", prazo 17/11/2026. Quem pegar a resposta dele em qualquer conversa: leia este arquivo inteiro antes de
> montar, e grave a escolha aqui embaixo, em "Decisão".

## O pedido (Marcelo, 15/11/2026)

"Pensei em criar uma aba nova: Funils. O que acha? E uma aba de automações, no estilo n8n, para que eu consiga ver tudo
o que está acontecendo no momento e como. Ou uma aba para funil e uma para automação ou as duas juntas. Me dê ideias."

## A recomendação do Claude

Funil e automação juntos, numa tela só, como **aba "Fluxo" dentro de Leads** (Leads fica com "Quadro", o kanban de
hoje, e "Fluxo"). Sem item novo no menu: em 13/11 ele reclamou que estava "cheio de aba".

```
 Buscar ──▶ Montar lote ──▶ Novo ──▶ Investigar ──▶ Qualificado ──▶ Sua aprovação ──▶ Envio ──▶ Respondeu ──▶ Reunião ──▶ Ganho
  Maps        Claude        19        Claude          6              Caixa          Farejador     2            0           3
```
(números de 15/11, depois da limpeza)

- **Cada caixa é uma etapa:** quantos leads estão nela agora, há quanto tempo o mais antigo está parado (vermelho
  quando passa do prazo da casa, ex.: qualificado há mais de 3 dias úteis) e, ao clicar, a lista deles.
- **Cada seta é um robô:** quem faz o passo (Claude, Farejador ou o Marcelo), se está rodando agora e com que progresso,
  a regra em uma frase ("no máximo 10 por dia, 8h30 às 18h") e o último erro.
- **Faixa de baixo, as rotinas que não são de lead:** pauta do Instagram (quinta), publicação, resumo das 8h,
  follow-up automático, resposta automática da Clínica Michele. Cada uma com chave liga/desliga, última e próxima vez, e
  quanto gastou do limite do Claude (hoje isso não aparece em lugar nenhum).
- **Por quê:** numa olhada se vê onde o funil entope. Em 15/11 entope na aprovação: 1 envio em 30 dias, 8 mensagens
  esperando.

**O que não fazer:** editor de verdade no estilo n8n (arrastar e criar automação): as automações são código no Farejador,
um editor leva semanas e pode quebrar o envio. E não criar vários funis agora (indicação, clientes, Instagram): só a
prospecção tem dados.

**Custo:** primeira versão em cerca de 1 dia, só com dados que o Hounder já tem (`empresas.estagio`, `jobs`,
`disparos`, `social_rotinas`, `farejador_status`). Depois: tempo médio em cada etapa, pelo histórico de mudança de estágio
em `atividades`.

## Respostas possíveis (e o que fazer em cada uma)

| Ele responde | O que o Claude faz |
|---|---|
| "Como recomendado" | Monta a aba Fluxo dentro de Leads, com as etapas, os robôs e a faixa de rotinas. Publica e mostra. |
| "Separado: Funis e Automações" | Duas telas no menu. Funis = as etapas com números e tempo parado. Automações = os robôs e as rotinas com as chaves. |
| "Só o funil" ou "Só as automações" | Monta só a metade pedida, como aba dentro de Leads. |
| "Quero editar as automações como no n8n" | Explica o custo (semanas, risco no envio) e propõe começar pelo mapa com as chaves; só segue se ele confirmar. |
| "Não agora" | Tarefa cancelada com o motivo; este arquivo fica como histórico. |

## Decisão

**Superada em 16/11/2026.** O Marcelo voltou ao pedido em outra conversa, com a ideia mais desenvolvida, e respondeu
"Pode mandar bala" às 5 decisões de `PLANO-FUNIS.md`: um lugar "Funis" com duas abas (Funis e Automações), protótipo
antes do Hounder e n8n fora do painel. Vale o que está lá (o protótipo está no ar; a pergunta aberta é a tarefa
"Mexer no protótipo dos Funis e dizer o que muda"). A tarefa daqui foi fechada como respondida.
