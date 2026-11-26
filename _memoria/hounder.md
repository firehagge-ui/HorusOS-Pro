# Hounder: agentes, mesa, especialistas e esteira (movido do CLAUDE.md em 23/11/2026, sem edição)

**Time de agentes de prospecção (Fase 1 no ar em 29/09/2026, até 10 ativos):** `ferramentas/hound-dog/PLANO-AGENTES.md`.
**Mesa de agentes (30/09):** tela do Hounder onde o Marcelo aprova e envia o que cada agente propõe, com a conversa ao lado.
**Especialistas por nicho (30/09):** Clara (clínicas), Lia (eventos), Rafa (oficinas). Cada um tem um caderno em
`_memoria/prospeccao/segmentos/` que todo agente do nicho lê; correção do Marcelo marcada "vale pro nicho todo" vira lição de todos.
Lead com agente: informação nova também vai pra memória dele (`hd_agente_nota`).
**Follow-up programado (30/09):** o Farejador acha lead parado há 3 dias e o agente deixa UM follow-up pronto pro 4º dia, em
Disparos › "Follow-ups programados". Lead que falou por último e ficou 3h sem resposta vira aviso no WhatsApp do Marcelo.
Nada sai sem aprovação.
O serviço de CRM + WhatsApp que as mensagens oferecem ainda não foi entregue a ninguém: base em
`_conhecimento/network/servico-crm-whatsapp.md`, demo e troca das chaves do Pronto antes da primeira R1.

**A esteira tem botões desde 26/09/2026:** "Montar lote" na lista (desde 13/11: filtro dele, CNPJ, o Claude escolhe as melhores e
escreve a M1 e os follow-ups; "Fazer a triagem" ficou só na lista de planilha; a busca tem o motor "Sem Google"),
"Investigar" na ficha (investigação profunda, Opus 5.5, uma por vez) e "Falar sobre este lead" (chat com a
ficha, a investigação e o Disparos no contexto, que grava no CRM quando pedido). Cada botão abre um Claude
novo no Farejador, não esta conversa. O Conselho continua sendo pedido por texto, nomeando o lead.
**Pedido de agente do Farejador leva o geral sempre e o específico só do caso** (Marcelo, 22/10/2026): sinais pra todo
lead, caderno e catálogo só do nicho dele; medir o tamanho antes e depois e provar a qualidade num teste sem gravar.
Resultado vence economia: "se for necessário usar muitos tokens pra ter um resultado incrível, pode usar".
