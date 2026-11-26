// As travas em código do Claude Code, chamáveis de qualquer ferramenta (Codex, Agy, terminal).
// Usa os mesmos hooks, sem copiar a lógica:
//   node ferramentas/agentes/checar.mjs compliance <cliente>   varre os termos que o conselho do cliente veta
//   node ferramentas/agentes/checar.mjs deploy <url>           testa cada arquivo que a página publicada chama
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const [modo, alvo] = process.argv.slice(2);
const rodar = (hook, entrada) => spawnSync(process.execPath, [path.join(RAIZ, '.claude', 'hooks', hook)], { input: JSON.stringify(entrada), encoding: 'utf8', env: { ...process.env, CLAUDE_PROJECT_DIR: RAIZ } }).stdout;

if (modo === 'compliance' && alvo) {
  const s = rodar('guarda.mjs', { tool_input: { command: `deploy clientes/${alvo}` } });
  console.log(s ? JSON.parse(s).hookSpecificOutput.permissionDecisionReason : `clientes/${alvo}: nenhum termo vetado (ou o cliente não é regulado).`);
  process.exit(s ? 2 : 0);
} else if (modo === 'deploy' && alvo) {
  const s = rodar('conferir-deploy.mjs', { tool_input: { command: 'netlify deploy' }, tool_response: { stdout: alvo } });
  const texto = s ? JSON.parse(s).hookSpecificOutput.additionalContext : 'Não consegui conferir (URL fora do padrão ou sem resposta).';
  console.log(texto);
  process.exit(/fora do 200|responde [45]/.test(texto) ? 2 : 0);
} else {
  console.log('uso: node ferramentas/agentes/checar.mjs compliance <cliente> | deploy <url>');
  process.exit(1);
}
