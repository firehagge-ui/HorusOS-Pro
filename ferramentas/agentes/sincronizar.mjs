// Fonte única para as outras ferramentas: gera o AGENTS.md (Codex e Agy) a partir do CLAUDE.md, e a .agents/skills/
// como espelho da .claude/skills/. Rode depois de mexer no núcleo ou numa skill: npm run agentes
// A impeccable fica de fora: o instalador dela cuida da cópia de cada ferramenta.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const ORIGEM = path.join(RAIZ, '.claude', 'skills');
const DESTINO = path.join(RAIZ, '.agents', 'skills');
const FORA = new Set(['impeccable', 'README.md']);

const PREAMBULO = `<!-- Gerado do CLAUDE.md por \`npm run agentes\`. Não edite aqui: a fonte é o CLAUDE.md. -->

# Horus OS no Codex e no Agy

O núcleo abaixo é o mesmo do Claude Code. O que muda neste ambiente:

- **Regras por pasta.** As regras de site (\`.claude/rules/site.md\`) e de post e imagem (\`.claude/rules/conteudo.md\`) não
  carregam sozinhas aqui: leia a regra antes de trabalhar numa pasta de site ou de post.
- **Skills.** Estão em \`.agents/skills/\`, espelho da \`.claude/skills/\`. O índice com o estado de cada uma está em
  \`.claude/skills/README.md\`.
- **Travas em código.** Os hooks do Claude Code não rodam aqui. Antes de deploy de cliente regulado, rode
  \`node ferramentas/agentes/checar.mjs compliance <cliente>\`; depois de qualquer deploy, rode
  \`node ferramentas/agentes/checar.mjs deploy <url>\`. Zip de deploy só por \`python zipfile\`.
- **Hounder.** Sem as ferramentas \`hd_*\`, avise e deixe na pasta do cliente a lista do que falta gravar.
- **Agy.** O papel dele é buscar e trazer com prova (imagens do ChatGPT, prints, fontes). Tema, texto e veredito são do
  Claude e do Marcelo. Os pedidos e testes dele estão em \`ferramentas/agy/\`.

---

`;

const copiar = (de, para) => {
  fs.mkdirSync(para, { recursive: true });
  for (const e of fs.readdirSync(de, { withFileTypes: true })) {
    const a = path.join(de, e.name), b = path.join(para, e.name);
    if (e.isDirectory()) { if (e.name !== 'node_modules' && e.name !== '__pycache__') copiar(a, b); }
    else fs.copyFileSync(a, b);
  }
};
const daFonte = () => fs.readdirSync(ORIGEM, { withFileTypes: true }).filter(e => e.isDirectory() && !FORA.has(e.name) && fs.existsSync(path.join(ORIGEM, e.name, 'SKILL.md'))).map(e => e.name);

// --conferir: só diz se o AGENTS.md e o espelho batem com a fonte (o `npm run organizacao` usa). Não grava nada.
if (process.argv.includes('--conferir')) {
  const dif = [];
  const sem = (t) => t.replace(/\r\n/g, '\n');
  const agents = path.join(RAIZ, 'AGENTS.md');
  if (!fs.existsSync(agents) || sem(fs.readFileSync(agents, 'utf8')) !== sem(PREAMBULO + fs.readFileSync(path.join(RAIZ, 'CLAUDE.md'), 'utf8'))) dif.push('AGENTS.md');
  const andar = (de, para) => {
    for (const e of fs.readdirSync(de, { withFileTypes: true })) {
      if (e.name === 'node_modules' || e.name === '__pycache__') continue;
      const a = path.join(de, e.name), b = path.join(para, e.name);
      if (e.isDirectory()) andar(a, b);
      else if (!fs.existsSync(b) || !fs.readFileSync(a).equals(fs.readFileSync(b))) dif.push(path.relative(RAIZ, b).replace(/\\/g, '/'));
    }
  };
  const fonte = daFonte();
  for (const s of fonte) andar(path.join(ORIGEM, s), path.join(DESTINO, s));
  if (fs.existsSync(DESTINO)) for (const e of fs.readdirSync(DESTINO, { withFileTypes: true })) if (e.isDirectory() && !FORA.has(e.name) && !fonte.includes(e.name)) dif.push(`.agents/skills/${e.name} (saiu da fonte)`);
  console.log(dif.length ? `Fora de sincronia (${dif.length}): ${dif.slice(0, 6).join(', ')}${dif.length > 6 ? ', ...' : ''}. Rode npm run agentes.` : 'Codex e Agy em sincronia com o núcleo e as skills.');
  process.exit(dif.length ? 1 : 0);
}

// 1. AGENTS.md
const nucleo = fs.readFileSync(path.join(RAIZ, 'CLAUDE.md'), 'utf8');
fs.writeFileSync(path.join(RAIZ, 'AGENTS.md'), (PREAMBULO + nucleo).replace(/\r\n/g, '\n'));   // um fim de linha só

// 2. .agents/skills: tira o que não existe mais na fonte e recopia o resto
fs.mkdirSync(DESTINO, { recursive: true });
const fonte = daFonte();
let removidas = 0;
for (const e of fs.readdirSync(DESTINO, { withFileTypes: true })) {
  if (!e.isDirectory() || FORA.has(e.name)) continue;
  fs.rmSync(path.join(DESTINO, e.name), { recursive: true, force: true });
  if (!fonte.includes(e.name)) removidas++;
}
for (const s of fonte) copiar(path.join(ORIGEM, s), path.join(DESTINO, s));
fs.writeFileSync(path.join(DESTINO, 'LEIA-ME.md'), '# Espelho gerado\n\nEsta pasta é cópia da `.claude/skills/`, gerada por `npm run agentes`. Edite a skill lá; aqui ela é sobrescrita.\n');
console.log(`AGENTS.md gerado (${nucleo.split('\n').length} linhas do núcleo). Skills espelhadas: ${fonte.length}. Removidas do espelho: ${removidas}.`);
