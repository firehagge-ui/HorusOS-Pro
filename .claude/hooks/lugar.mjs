// Hook PreToolUse (Write): arquivo novo nasce no lugar do mapa (25/11/2026, "não quero que nada nunca fique fora do
// lugar"). Barra só os dois casos que desarrumam a raiz: arquivo solto na raiz e pasta nova na raiz que o mapa do
// README.md não conhece. Dentro das pastas, quem confere é o `npm run organizacao`, que a /salvar roda antes do commit.
// Editar o que já existe e escrever fora do repositório (scratchpad, memória) passam sempre. Defeito do hook libera.
import fs from 'node:fs';
import path from 'node:path';
import { permitidoNaRaiz } from '../../ferramentas/manutencao/organizacao.mjs';

let entrada = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (c) => { entrada += c; });
process.stdin.on('end', () => {
  try {
    const dados = JSON.parse(entrada || '{}');
    const alvo = dados.tool_input?.file_path;
    if (!alvo) return;
    const raiz = path.resolve(process.env.CLAUDE_PROJECT_DIR || dados.cwd || process.cwd());
    const abs = path.resolve(raiz, alvo);
    if (fs.existsSync(abs)) return;
    const rel = path.relative(raiz, abs);
    if (!rel || rel.startsWith('..') || path.isAbsolute(rel)) return;
    const motivo = permitidoNaRaiz(rel, raiz);
    if (motivo) process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: 'deny', permissionDecisionReason: motivo } }));
  } catch { /* defeito do hook nunca trava o trabalho */ }
});
