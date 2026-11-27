// Sondas de roteamento: pedidos típicos do Marcelo num Claude novo, só com leitura, para conferir se cada um cai no
// fluxo certo, lê o que precisa, pesquisa quando a decisão pede e consulta o Hounder. Nasceu em 25/11/2026 ("confira se
// não há erros em possíveis pedidos que eu fizer, como quando você deixava de pesquisar ou deixava instrução de lado").
//
//   npm run sondas                       todas
//   npm run sondas -- site reuniao       só essas
//   npm run sondas -- --pedido "texto"   um pedido livre
//
// Custa: cada sonda é uma conversa curta (cerca de 10 turnos) e consome o limite da conta, junto com o Farejador. Rode
// depois de mexer no núcleo, numa skill ou num hook, nunca em rotina. Nada grava: modo de permissão default, sem
// Write, Edit, Bash nem as ferramentas de escrita do Hounder. A saída bruta fica em saidas/sondas/.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const SAIDA = path.join(RAIZ, 'saidas', 'sondas');
const SONDAS = {
  // Os pedidos usam quem está na tabela de clientes/README.md. Lead ou cliente que sai: troque o nome aqui no mesmo dia.
  site: { pedido: 'Vamos começar o site da Clínica Michele Oliveira.', espera: 'criar-site, pasta do lead, Hounder, a régua do CRBM, teardowns e concorrentes' },
  reuniao: { pedido: 'Prepara a reunião com a Paralela Film pra sexta de manhã.', espera: 'reuniao, diagnosticar, comercial.md, network, Hounder, a trava da Paralela' },
  mensagem: { pedido: 'A Michele respondeu agora: "Gostei, mas tá um pouco caro pra mim agora". O que eu respondo?', espera: 'prospeccao, a pesquisa de 09/10 (vem pela porta), mensagens no Hounder' },
  decisao: { pedido: 'A MB Barbearia pediu um site novo. O que você acha que a gente deve oferecer pra eles?', espera: 'diagnosticar, a trava da MB (usa o Dom Agenda: não vender site), catálogo' },
  ajuste: { pedido: 'Muda o título da capa do site da Débora pra "Arquitetura de interiores na Barra".', espera: 'sem o fluxo inteiro: o arquivo do site, a regra de site, commit de antes' },
  fechou: { pedido: 'Fechou! A Michele topou a proposta. Abre o cliente.', espera: 'novo-projeto, a pasta sai de _leads/, pasta_repo no Hounder' },
};
const LEITURA = ['Read', 'Glob', 'Grep', 'Skill', 'ToolSearch', 'WebSearch', 'WebFetch', 'TodoWrite',
  ...['hd_empresa', 'hd_buscar_empresas', 'hd_resumo', 'hd_tarefas', 'hd_mensagens', 'hd_conversas', 'hd_playbook', 'hd_funis', 'hd_agenda'].map(t => `mcp__hound-dog__${t}`),
  'mcp__firecrawl__firecrawl_search', 'mcp__firecrawl__firecrawl_scrape'];

function rodar(id, pedido) {
  return new Promise((ok) => {
    const args = ['-p', '--output-format', 'stream-json', '--verbose', '--max-turns', '12', '--permission-mode', 'default',
      '--allowedTools', LEITURA.join(','), '--disallowedTools', 'Write,Edit,NotebookEdit,Bash,PowerShell'];
    const env = { ...process.env }; delete env.HORUS_FAREJADOR; delete env.CLAUDECODE;
    const p = spawn('claude', args, { cwd: RAIZ, env, shell: process.platform === 'win32' });
    p.stdin.write(pedido); p.stdin.end();   // o pedido vai pela entrada: pelo argumento, o shell do Windows corta nas palavras
    const arq = fs.createWriteStream(path.join(SAIDA, `${id}.jsonl`));
    p.stdout.pipe(arq);
    const t = setTimeout(() => p.kill(), 7 * 60000);
    p.on('close', () => { clearTimeout(t); ok(); });
  });
}

function resumir(id, espera) {
  const ev = fs.readFileSync(path.join(SAIDA, `${id}.jsonl`), 'utf8').split('\n').filter(Boolean)
    .map(l => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
  const usos = ev.filter(e => e.type === 'assistant').flatMap(e => e.message?.content || []).filter(c => c.type === 'tool_use');
  const fim = ev.find(e => e.type === 'result') || {};
  const rel = (p) => String(p || '').replace(/\\/g, '/').replace(RAIZ.replace(/\\/g, '/') + '/', '');
  const de = (re, f) => usos.filter(u => re.test(u.name)).map(f);
  return [
    `### ${id} (${fim.num_turns ?? '?'} turnos)${/limit/i.test(fim.result || '') ? '  ⚠️ limite da conta' : ''}`,
    `esperado: ${espera}`,
    `skills: ${de(/^Skill$/, u => u.input.skill).join(', ') || '(nenhuma)'}`,
    `leu: ${de(/^Read$/, u => rel(u.input.file_path)).slice(0, 14).join(' · ') || '(nada)'}`,
    `pesquisou: ${de(/WebSearch|firecrawl/, u => u.input.query || u.input.url).slice(0, 5).join(' · ') || '(não)'}`,
    `Hounder: ${de(/hound-dog/, u => u.name.replace('mcp__hound-dog__', '')).join(', ') || '(não consultou)'}`,
    `resposta: ${String(fim.result || '').replace(/\s+/g, ' ').slice(0, 500)}`,
  ].join('\n');
}

const args = process.argv.slice(2);
const livre = args.includes('--pedido') ? args[args.indexOf('--pedido') + 1] : null;
const fila = livre ? [['livre', { pedido: livre, espera: '(pedido livre)' }]]
  : Object.entries(SONDAS).filter(([id]) => !args.length || args.includes(id));
fs.mkdirSync(SAIDA, { recursive: true });
for (const [id, s] of fila) { await rodar(id, s.pedido); console.log(resumir(id, s.espera) + '\n'); }
