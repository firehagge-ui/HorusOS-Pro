# Como a rede trabalha com o Claude Code e outros agentes

> **Fonte:** grupos IA Business 1 a 5 (comunidade MazyOS) · **primeira gravação:** 02/12/2026.
> **Confiança: MÉDIA.** É prática de quem está construindo agora, não regra. Onde contradiz o `CLAUDE.md`, a casa vence.

## Subagente: menos do que parece

- Um guia da Anthropic de 22/10/2026 sobre quando usar subagentes circulou no grupo (via r/ClaudeAI, não lido na fonte):
  um modelo, uma janela de contexto e um laço de ferramentas; procedimento do domínio em skill; o modelo escreve e revisa
  o próprio plano; subagente só quando se mede piora por contexto inchado, para trabalho paralelo descartável ou quando
  o agente se perde. Link citado:
  https://www.reddit.com/r/ClaudeAI/comments/1xdwquj/anthropics_new_guide_oct_22_argues_most_agents/
- Na prática dos membros: **subagente sem o contexto dos testes erra mais**, e trabalho paralelo no mesmo arquivo dá
  conflito na hora de juntar, mesmo com worktree. Preferem fluxo **sequencial**.
- **Selo:** recomendado por mais de um membro · **visto em:** IA Business 1, 25/11/2026.

## Fluxo pronto em vez de pedido solto

- Montar fluxos fixos que se repetem: planejar, fazer, revisar; se a revisão reprova, volta até X vezes. Exemplo citado
  para uma tela com design pronto: frontend, depois QA, depois code review.
- O fluxo fica salvo e serve a vários projetos, para não explicar de novo como o trabalho é feito.
- A casa já faz isso pelas portas (`/criar-site`, `/reuniao` etc.); a ideia útil é o laço de reprovação explícito.
- **Selo:** citado por mais de um membro · **visto em:** IA Business 1, 25/11/2026.

## Revisão por outro modelo

- O Claude lidera e outro modelo (Codex, Gemini) revisa como adversário. Ver `ferramentas-e-skills.md`.
- Para revezar Claude e Codex no mesmo projeto quando acaba a cota: manter um arquivo de handoff com as definições; sem
  ele, dar ao Codex outra frente para não pisar no mesmo código.
- **Selo:** recomendado por mais de um membro · **visto em:** IA Business 1, 3 e 4, 25/11 a 01/12/2026.

## Contexto e sessão

- Handoff e limpar o contexto em vez de arrastar uma sessão enorme; cada projeto numa pasta, cada frente numa conversa.
- A cada modelo novo, revisar o setup: várias skills perdem sentido. Skill rende mais fora de código (processo de
  negócio), onde sem ela o agente fica se batendo e gastando token.
- Novidade se testa no próprio fluxo antes de adotar; o resto é ruído.
- **Selo:** citado por mais de um membro · **visto em:** IA Business 1, 25/11/2026.
- **Atualização (03/12):** com janela de 1 milhão de tokens o Claude começa a alucinar e misturar cliente. Membros
  param em 300 a 400 mil, fecham o handoff e dão `/clear` em vez de deixar autocompactar, que gasta muito token.
  Selo: citado por mais de um membro · visto em: IA Business 1, 02/12/2026.

## Contexto do cliente

- Gravar a primeira call, transcrever e entregar ao Claude junto com o Instagram e o Google Meu Negócio do cliente: ele
  responde as perguntas do briefing e monta o contexto. Cada cliente numa pasta própria.
- A casa já tem `/reuniao`; a ideia útil é juntar transcrição, Instagram e GMB numa entrada só.
- **Selo:** citado uma vez · **visto em:** IA Business 5, 02/12/2026.

## Base de conhecimento

- Para memória de projeto de código, **pastas e `.md` dentro do próprio repositório bastam**: o agente já navega. O
  Obsidian vale para anotação manual e conhecimento que não é de um projeto. "Segundo cérebro" bom guarda o jeito de
  pensar do dono, não só o log do chat.
- Grupo de WhatsApp para a base: **em lote algumas vezes ao dia**, não em tempo real (menos risco de bloqueio, menos
  ruído, menos custo), e o que importa vira tarefa.
- Esta pasta segue as duas ideias.
- **Selo:** citado por mais de um membro · **visto em:** IA Business 3 e 4, 28/11 e 01/12/2026.
