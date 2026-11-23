# Testes de prospecção: as abordagens e o placar (aberto em 08/10/2026)

## ⏳ Proposta esperando o Marcelo (15/11/2026): comparar a abertura do Wagner com a da casa

Tarefa no Hounder: "Decidir se comparamos as duas primeiras mensagens (Wagner × casa)", prazo 17/11. Quem pegar a
resposta dele em qualquer conversa: leia esta seção e grave a escolha em "Decisão".

- **Origem:** em 14/11 ele pediu o lado a lado das mensagens no estilo do Wagner Mazzeo (skill `prospecta-maps`,
  textos em `.claude/skills/prospecta-maps/monta-rodada.js`) e no estilo da pesquisa; em 15/11 perguntou "vamos testar as
  duas aberturas?" e, sobre a Dra. Mônica, preferiu a do Wagner ("começa uma conversa em vez de tentar vender"). É a
  segunda vez que ele puxa a pergunta sobre o negócio (06/11 foi a primeira, barrada pela pesquisa, em `aprendizados.md`).
- **As duas aberturas:**
  - Wagner: "Oi, aqui é o Marcelo. Vi a [empresa] no Google com nota [X] em [Y] avaliações, mas sem site. Como chega
    cliente novo pra vocês hoje: mais por indicação ou pelo Google também?" (uma mensagem só).
  - Casa: "Bom dia, [nome do dono]! Tudo bem? Aqui é o Marcelo, da Horus." e, depois da resposta, o corpo com o fato
    daquele lead terminando em "Posso te mostrar como ficaria?".
  - Depois da resposta, as duas seguem iguais (corpo com licença, prévia só depois do sim).
- **O problema que trava:** em 30 dias até 15/11 saiu 1 mensagem e havia 17 rascunhos parados. Com 12 leads de cada lado
  a diferença é sorte. Precisa de uns 40 por lado, o que só o "Montar lote" dá.
- **A proposta (5 decisões):** (1) só leads novos do "Montar lote"; os 6 Qualificados de 14/11 ficam com a da casa;
  (2) muda só a primeira mensagem, por sorteio em pares do mesmo nicho; (3) mede resposta em 48h e reunião marcada,
  etiquetas `abordagem:pergunta-wagner` e `abordagem:previa-com-licenca`; (4) para em 40 leads por lado ou 30 dias;
  (5) o "Montar lote" do Farejador passa a sortear e escrever as duas (código em `farejador/lote.mjs` e
  `promptLote` em `prompts.mjs`), e o Farejador reinicia.

| Ele responde | O que fazer |
|---|---|
| "Tudo como recomendado" | Implementar as 5 decisões, reiniciar o Farejador, registrar aqui e no Hounder. |
| Um número que muda (ex.: "3: mede só resposta") | Ajustar só aquele ponto e implementar o resto. |
| "Usa a do Wagner em todos" | Avisar uma vez que contraria a pesquisa (pergunta de pescaria, regra 5) e, se ele confirmar, trocar a abertura padrão no `promptLote` e anotar a data. |
| "Não" | Tarefa cancelada; o método de 03/11 continua. |

**Decisão:** [FALTA: resposta do Marcelo]

## 🔴 O método desde 03/11/2026 (decisão do Marcelo, "tudo como recomendado")

Tarefa do Hounder "Decidir o método de prospecção depois da avaliação de 15/10". Base: a pesquisa de 09/10, que vem
acima da doutrina antiga (`15-o-que-deu-certo.md`), e o placar de 03/11 (nenhum lead novo contatado desde 15/10;
as prévias da New Place e do Gabriel nunca foram montadas).

1. **P2 aprovada: prévia com licença. O braço `previa` foi aposentado.** O corpo diz o que eu montaria e termina em
   "Posso te mostrar como ficaria?". A casa monta em 24h só pra quem disser sim. Nunca "comecei a montar" se nada foi
   montado. Por quê: a prévia não pedida é a estratégia com mais fracassos em 2026 (regra 7), e a troca não custou nada.
2. **P1 aprovada como padrão, sem teste.** O passo 1 chama quem decide pelo nome, conferido na ficha, no CNPJ, no site
   ou no perfil. Sem nome conferido: "Falo com quem cuida da [empresa]?". Por quê: C13 mede 1,5% com contato genérico,
   11% com o nome e 18% com o nome e o problema. Testar contra a abertura genérica dividiria um volume pequeno.
3. **Um método só, sem braços de texto.** Abertura pelo nome → corpo de até 60 palavras com o problema que custa
   cliente → "Posso te mostrar como ficaria?" → monta depois do sim. Etiqueta `abordagem:previa-com-licenca` em todo
   lead novo (o Farejador põe sozinho na investigação). A medida é reunião marcada. Por quê: com uns 12 leads em 4
   semanas, quatro braços nunca chegam aos 10 contatos. O placar volta a comparar quando houver um segundo canal de
   verdade (WhatsApp contra ligação). O teste casa × curiosidade do agente também foi encerrado.
4. **Preço vai na resposta ao sim, antes de montar.** "Fica entre R$ 1.200 e R$ 2.000, depende de quantas páginas.
   Monto em 24h e te mostro amanhã às 10h ou às 16h?". Nunca no primeiro corpo. Por quê: a pesquisa (T1) manda dizer
   preço antes do trabalho, e o corpo fica curto. A P3 (faixa para "quanto custa?") continua valendo.

Onde mudou no código: `ferramentas/hound-dog/farejador/prompts.mjs` (bloco "O MÉTODO DA CASA" e variantes do passo 1),
`farejador/tarefas.mjs` (etiqueta e formato) e `lib/agentes.mjs` (`formatoDaVez` sempre "casa"). Vale depois de
reiniciar o Farejador.

O resto deste arquivo é o histórico do teste de 08/10 a 03/11.

> Pedido do Marcelo (08/10): testar e validar tipos diferentes de prospecção, de forma organizada,
> **sem assumir antes qual é a melhor**, medindo contatos, respostas, reuniões marcadas e clientes.
> Nasceu da análise de todas as conversas até 08/10 (as linhas de 08/10 em `aprendizados.md`).

## As regras do Marcelo (08/10/2026)

- **Por enquanto, tudo por WhatsApp.** Ligação só se o Marcelo quiser ligar; aí ela entra no placar
  como `ligacao`, fora da comparação principal. O roteiro está em `30-ligacao.md`.
- **A prévia não é etapa obrigatória.** O caminho padrão é: conversa → reunião marcada → só então o
  site, que a casa monta em 24 horas. Não se gasta tempo de produção antes de validar o interesse.
- **A prévia enviada por mensagem é uma abordagem a testar**, ao lado da padrão, pra descobrir se ela
  gera mais respostas e reuniões.

## As abordagens

| Etiqueta no Hounder | O que é | Estado |
|---|---|---|
| `abordagem:dois-passos` | Abertura curta que confirma quem decide → corpo (fato, "pra evitar que", "eu posso montar", pedido) → reunião. **Regra nova:** o corpo é aprovado junto com a abertura e sai em até 1 hora depois da primeira resposta humana. | rodando |
| `abordagem:previa` | Prévia leve do site montada antes (1 a 2 horas, a partir de template, `noindex`, em `clientes/_prototipos/<nome>/`) e mostrada na mensagem → reunião. | rodando |
| `abordagem:simples` | Uma mensagem só, a do Antônio de 28/09 (`exemplos.md`). | entra com a próxima lista do Spark |
| `abordagem:dois-passos-antigo` | Referência: os 9 leads abordados de 24/09 a 06/10, antes da regra da 1 hora. Não recebe lead novo. | fechada |
| `abordagem:ligacao` | Referência: Paralela Film (ligação fria do Antônio, 30/09). | fora da comparação |
| `abordagem:esboco-24h` | O roteiro das transcrições de cold call por texto (09/10): esboço começado antes, "fica pronto em 24h, se não gostar não paga", licença pra mostrar. Débora Reis e Spaço Saúde, por decisão do Marcelo, fora do sorteio. | rodando |

Lead que veio por relação (indicação, turma, sócio) não entra no teste: o canal é outro.

## Como os leads entram

Pares de leads parecidos (mesmo nicho ou mesma etapa); dentro de cada par, **sorteio** decide quem vai
pra qual abordagem. Assim ninguém escolhe a dedo o lead "mais fácil" pra abordagem preferida.

**Sorteio de 08/10** (semente `777b7616`):

| Par | Prévia | Dois passos |
|---|---|---|
| Arquitetura | Gabriel Arcanjo | Débora Reis |
| Qualificados restantes | New Place | Spaço Saúde |

⚠️ **Mudou em 09/10:** a Débora Reis e a Spaço Saúde saíram de "dois passos" e foram pra `esboco-24h`, por decisão
do Marcelo (roteiro das transcrições). "Dois passos" ficou sem lead até a próxima lista do Spark; o par de cada
sorteio novo precisa repor o braço.

Clínica Michele Oliveira fica fora até se saber se o "Abordado" de 07/10 foi uma mensagem real.

## O placar

`node ferramentas/hound-dog/scripts/placar.mjs` lê o Hounder e mostra, por abordagem:

- **Contatos:** lead com mensagem enviada (Disparos, WhatsApp ou atividade registrada).
- **Respostas:** resposta de gente depois do primeiro envio. Robô do WhatsApp Business e assistente
  virtual não contam (`AUTO_RESPOSTA_SQL` em `app/js/revisor.js`).
- **Reuniões marcadas:** R1 ou R2 na agenda, ou o lead passou por "Reunião marcada".
- **Clientes:** o lead chegou a "Ganho".

⚠️ A resposta à abertura engana: 8 dos 9 leads antigos responderam ao "oi" e nenhum marcou reunião. A
medida que decide é **reunião marcada**. Resposta só mostra se a abertura é lida.

## As regras que valem pra todas as abordagens

- **Todo contato vira registro no Hounder** no mesmo dia. Mensagem mandada pelo celular é reconhecida
  pelo Farejador. Ligação ou mensagem fora dele vira `hd_registrar_atividade`.
- **No máximo duas versões por mensagem.** Na terceira reescrita o problema é a tese, não o texto.
- **Sinal de compra recebe passo concreto:** horário fechado ("amanhã às 10h ou às 16h?"), nunca "pode ser?".
- **Corpo não vai pela recepção.** Se quem responde é a recepção, a regra das duas saídas de
  `20-escrita.md` §6 continua valendo, e o placar anota que não se falou com quem decide.
- **Pelo menos 10 contatos por abordagem antes de qualquer veredito.** Antes disso é leitura de caso.

## O ritual da sexta (15 minutos)

1. `node ferramentas/hound-dog/scripts/placar.mjs` e `node ferramentas/hound-dog/scripts/aprender.mjs 7`.
2. Uma linha em `aprendizados.md` pra cada padrão que apareceu duas vezes.
3. Os leads novos da semana entram em pares e passam pelo sorteio.

## O que falta

- Leads: duas abordagens com 10 contatos cada pedem uns 20 leads novos. Pedir lista nova ao Spark, com
  a triagem de 5 minutos.
- A mensagem simples de 28/09: `[FALTA: o Antônio confere no celular quem respondeu]`. Se houver o dado,
  esses leads entram como referência `abordagem:simples-28-09`.
- O resultado da R1 da Paralela Film (era 05/10): `[FALTA]`.
- **Decisão pendente do Marcelo (09/10, tarefa no Hounder):** as três propostas da pesquisa de evidência
  (`fontes/pesquisa-whatsapp-2026-10-09.md`, Parte 7). P1: abertura chamando quem decide pelo nome, contra a
  abertura atual. P2: trocar o braço `previa` por "prévia com licença" (o corpo pede pra montar o rascunho e só
  se monta pra quem disser sim). P3: faixa de preço aprovada por serviço pra responder "quanto custa?" no
  WhatsApp, emendando dois horários. O que for aprovado entra aqui antes do ritual da sexta.
  **P3 aprovada em 09/10:** "quanto custa?" de site recebe a faixa da Fase 1 do `comercial.md` (R$ 1.200 a
  R$ 2.000, depende de quantas páginas) e dois horários. Também aprovado: o corpo termina em "Posso te
  mostrar?" e os horários só vêm depois do sim, com a opção de ir pessoalmente. **P1 e P2 aprovadas em 03/11** (topo
  deste arquivo).
