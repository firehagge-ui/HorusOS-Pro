// Hook UserPromptSubmit: portas que entram só quando o pedido pede, em vez de regra sempre carregada
// (1 mensagem, 2 decisão, 3 reunião, 4 site).
// 1. Mensagem: pedido para escrever, revisar ou responder mensagem a lead ou cliente → a /prospeccao antes de mostrar,
//    com a pesquisa de 09/10 colada inteira (Marcelo, 03/11/2026: "não quero ter que pedir o alinhamento com a
//    pesquisa"). O gatilho pede verbo de escrita perto de mensagem, ou lead que respondeu (15% das falas em 26/11);
//    "ele não respondeu" fica de fora (RESPONDEU, abaixo).
// 2. Decisão aberta: o que oferecer, qual estratégia, vale a pena, pedido de cliente que pode não ser a melhor saída →
//    a /diagnosticar, com pesquisa quando o fato pode mudar a decisão.
// Só injeta contexto, nunca bloqueia. Qualquer erro sai em silêncio.
import fs from 'node:fs';
import path from 'node:path';
const MENSAGEM = new RegExp([
  String.raw`o que (eu )?(mando|respondo|falo|digo|escrevo)\b`,
  String.raw`\b(escrev\w*|mont\w*|faz|fazer|faça|revis\w*|mand\w*|respond\w*|reescrev\w*|ajeit\w*)\b[^.?!\n]{0,40}\b(mensage\w*|msg|whats\w*|direct|dm|e-?mail|follow-?up|abordage\w*|resposta|recado)\b`,
  String.raw`cara de ia|alinhad[oa] com a pesquisa|confere antes de (eu )?mandar|primeira mensagem|cold message`,
].join('|'), 'i');
// Lead que respondeu. O "não" entre quem e o verbo fica de fora: das 909 falas salvas até 26/11/2026, as 5 com "ele não
// respondeu" ou "ela não disse" eram relato, nenhuma pedido de mensagem ("Tire o Wagner. Ele não respondeu mais.").
// Quando ele quer o follow-up, o pedido diz "o que eu mando" ou "manda", e a porta abre pelo MENSAGEM.
const RESPONDEU = /\b(lead|cliente|dono|ela|ele)\b([^.?!\n]{0,25}?)\b(respondeu|mandou|perguntou|falou|disse|sumiu|visualizou)\b/gi;
const pedeMensagem = (p) => MENSAGEM.test(p) || [...p.matchAll(RESPONDEU)].some((m) => !/\bn[aã]o\b/i.test(m[2]));
const DECISAO = new RegExp([
  String.raw`o que (eu )?(ofere[cç]o|ofere[cç]er|fa[cç]o com|recomend\w*|sugere|faria)\b`,
  String.raw`qual (vai ser |seria |é )?(a |o )?(melhor )?(estrat[eé]gia|proposta|caminho|sa[ií]da|oferta|plano)\b`,
  String.raw`\bestrat[eé]gia\b[^.?!\n]{0,30}\b(de|pra|para|do|da)\b`,
  String.raw`vale a pena|o que voc[eê] (acha|faria|recomenda)|faz sentido (eu )?|devo (aceitar|cobrar|oferecer|fazer)`,
  String.raw`\bpediu\b[^.?!\n]{0,30}\b(tr[aá]fego|site|gest[aã]o|post|instagram|google|an[uú]ncio|rob[oô]|crm)\b`,
  String.raw`como (eu )?(cres[cç]o|vendo|fecho|aumento|consigo mais|trago mais)`,
].join('|'), 'i');
// 3. Reunião de venda e proposta → a /reuniao, que já inclui o diagnóstico (25/11/2026).
const REUNIAO = new RegExp([
  String.raw`(monta|prepara|organiza|planeja)\w*[^.?!\n]{0,25}\b(proposta|reuni[aã]o|r1|apresenta[cç][aã]o)\b`,
  String.raw`\b(r1|reuni[aã]o)\s+(com|da|do)\b`,
  String.raw`como foi a reuni[aã]o|sa[ií] da reuni[aã]o|depois da reuni[aã]o|como (eu )?apresento o pre[cç]o`,
].join('|'), 'i');
// 4. Site do zero, esboço ou repaginação → o fluxo da /criar-site, para a pesquisa vir antes do HTML (25/11/2026).
const SITE = new RegExp([
  String.raw`\b(cri\w*|faz|fazer|fa[cç]a|mont\w*|refaz\w*|repagin\w*|come[cç]\w*)\b[^.?!\n]{0,30}\b(site|landing|esbo[cç]o)\b`,
  String.raw`\b(novo|nova)\s+(site|landing)\b`,
].join('|'), 'i');

let entrada = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (c) => { entrada += c; });
process.stdin.on('end', () => {
  try {
    if (process.env.HORUS_FAREJADOR) return; // os pedidos do Farejador já trazem a doutrina deles
    const { prompt = '' } = JSON.parse(entrada || '{}');
    const partes = [];
    if (REUNIAO.test(prompt)) partes.push('REUNIÃO DE VENDA: siga a /reuniao (o caso, o negócio pela /diagnosticar com pesquisa, a oferta e o preço com o ok do Marcelo, a demo, a folha de uma página e o depois, com cada data virando tarefa).');
    else if (DECISAO.test(prompt)) partes.push('DECISÃO ABERTA: antes de recomendar, rode a /diagnosticar. Entenda o objetivo e o negócio, abra o dossiê e a ficha no Hounder, pesquise o que pode mudar a decisão (concorrente, preço de mercado, regra que pode ter mudado, caso de outro nicho ou país) e compare caminhos de verdade diferentes, um fora do catálogo. O pedido literal pode não ser a melhor saída: se não for, diga.');
    if (SITE.test(prompt)) partes.push('SITE: o fluxo é a /criar-site (modo site novo, esboço para reunião, repaginar ou ajuste pontual). Concorrentes estudados antes do HTML; conferência no navegador, detector e link no ar no fim.');
    if (pedeMensagem(prompt)) {
      partes.push('PORTA DA MENSAGEM: a primeira ferramenta desta resposta é a Skill com "prospeccao", antes de ler qualquer arquivo. Ela traz o roteiro do caso (primeira mensagem, lead que respondeu, cliente) e o revisor da casa; a pesquisa já vai abaixo, então não precisa abrir o arquivo dela. Devolva o quadro "a pesquisa diz -> a mensagem faz", com as regras da pesquisa abaixo. Nada é enviado sem o ok do Marcelo.');
      // A pesquisa entra inteira, para não depender de alguém lembrar de abrir o arquivo (sonda de 26/11/2026: a
      // /prospeccao devolveu o quadro sem ler a 15-o-que-deu-certo.md). São cerca de 2 mil tokens, só nas falas de mensagem.
      try {
        const raiz = process.env.CLAUDE_PROJECT_DIR || process.cwd();
        const pesquisa = fs.readFileSync(path.join(raiz, '_memoria', 'prospeccao', '15-o-que-deu-certo.md'), 'utf8');
        partes.push(`\n\nA PESQUISA DE 09/10, NA ÍNTEGRA (_memoria/prospeccao/15-o-que-deu-certo.md):\n\n${pesquisa}`);
      } catch { partes.push('(Leia _memoria/prospeccao/15-o-que-deu-certo.md antes de escrever.)'); }
    }
    if (!partes.length) return;
    process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'UserPromptSubmit', additionalContext: partes.join(' ') } }));
  } catch { /* silencioso */ }
});
