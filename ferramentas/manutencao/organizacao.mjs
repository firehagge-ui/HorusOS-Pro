// Conferência de organização do HorusOS: o que está fora do lugar, e onde deveria estar.
// Nasceu em 25/11/2026, na reorganização: "não quero que nada nunca fique desorganizado ou fora do lugar".
//
//   npm run organizacao            confere tudo e sai com código 1 se houver erro
//   npm run organizacao -- --curto só o placar e os erros
//
// Quem chama: a /salvar antes de cada commit, a varredura do /atualizar e o hook `lugar` (usa permitidoNaRaiz).
// Erro é o que desarruma de verdade (lixo no Git, pasta fora do mapa, índice que não bate, link quebrado em instrução).
// Aviso é o que merece um olhar (README faltando, subpasta que o README não cita, arquivo pesado, conselho sem varredura).
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const ARQUIVOS_DA_RAIZ = new Set(['CLAUDE.md', 'AGENTS.md', 'README.md', 'package.json', 'package-lock.json', '.gitignore',
  '.gitattributes', '.env', '.env.example', '.mcp.json', 'netlify.toml']);
const OCULTAS_DA_RAIZ = new Set(['.git', '.claude', '.agents', '.impeccable', '.codex', '.obsidian', '.vscode', '.github', 'node_modules']);

const ler = (raiz, f) => { try { return fs.readFileSync(path.join(raiz, f), 'utf8'); } catch { return ''; } };

/** As pastas da raiz que o mapa do README.md conhece (primeira coluna da tabela "Onde está cada coisa"). */
export function pastasDoMapa(raiz = RAIZ) {
  const t = ler(raiz, 'README.md');
  const sec = t.split(/\n## Onde está cada coisa/)[1]?.split(/\n## /)[0] || '';
  const out = new Set();
  for (const l of sec.split(/\r?\n/)) {
    if (!l.startsWith('|')) continue;
    const col = l.split('|')[1] || '';
    for (const m of col.matchAll(/`([^`]+)`/g)) if (m[1].includes('/')) out.add(m[1].split('/')[0]);
  }
  return out;
}

/** Diz se um caminho novo pode nascer onde está. Devolve null (pode) ou o motivo e o lugar certo. */
export function permitidoNaRaiz(rel, raiz = RAIZ) {
  const partes = rel.replace(/\\/g, '/').split('/').filter(Boolean);
  if (!partes.length) return null;
  const topo = partes[0];
  if (partes.length === 1) {
    if (ARQUIVOS_DA_RAIZ.has(topo) || OCULTAS_DA_RAIZ.has(topo)) return null;
    return `Arquivo solto na raiz não entra (${topo}). O lugar de cada coisa está no mapa do README.md: saída gerada vai para saidas/, rascunho para o scratchpad da sessão, estudo para referencias/, documento de cliente para a pasta dele.`;
  }
  if (OCULTAS_DA_RAIZ.has(topo) || topo.startsWith('.') || pastasDoMapa(raiz).has(topo)) return null;
  return `Pasta nova na raiz (${topo}/) só depois de entrar no mapa do README.md, numa linha da tabela "Onde está cada coisa". Veja se ela não cabe numa pasta que já existe (ferramentas/, produtos/, referencias/, saidas/).`;
}

function conferir(raiz) {
  const achados = [];
  const erro = (onde, msg) => achados.push({ n: 'ERRO', onde, msg });
  const aviso = (onde, msg) => achados.push({ n: 'AVISO', onde, msg });
  const git = (c) => execSync(`git ${c}`, { cwd: raiz, maxBuffer: 1 << 28, stdio: ['pipe', 'pipe', 'ignore'] }).toString('utf8');
  const noGit = git('ls-files -z').split('\0').filter(Boolean);

  // 1. Raiz: só o que o mapa conhece
  const mapa = pastasDoMapa(raiz);
  for (const e of fs.readdirSync(raiz, { withFileTypes: true })) {
    const motivo = permitidoNaRaiz(e.isDirectory() ? `${e.name}/x` : e.name, raiz);
    if (motivo) erro(e.name + (e.isDirectory() ? '/' : ''), motivo);
  }
  for (const p of mapa) {
    if (p === '_gestao' || p.startsWith('.')) continue;
    if (!fs.existsSync(path.join(raiz, p))) aviso(`${p}/`, 'está no mapa do README.md e não existe: tire a linha ou crie a pasta.');
    else if (!fs.existsSync(path.join(raiz, p, 'README.md')) && !fs.existsSync(path.join(raiz, p, 'CLAUDE.md'))) aviso(`${p}/`, 'pasta do mapa sem README.md dizendo o que guarda.');
  }

  // 2. Lixo e cópia dentro do Git
  const LIXO = [/(^|\/)(Thumbs\.db|\.DS_Store|desktop\.ini)$/i, /(^|\/)~\$/, /\.(tmp|bak|orig|swp|pyc)$/i, /(^|\/)__pycache__\//, / \(\d+\)\.[a-z0-9]+$/i, /(^|\/)(c[oó]pia de|copy of) /i];
  for (const f of noGit) {
    if (LIXO.some(re => re.test(f))) erro(f, 'arquivo de lixo no Git. Apague (git rm).');
    else if (/^clientes\/.*\/(versoes|versões)\//.test(f) || /^clientes\/.*\/antes-[^/]*\d{2}-\d{2}[^/]*\//.test(f)) {
      const pasta = f.match(/^(clientes\/.*?\/(versoes|versões|antes-[^/]*))\//)[1];
      if (!achados.some(a => a.onde === pasta + '/')) erro(pasta + '/', 'cópia de versão dentro da pasta. O Git guarda cada versão: git rm -r da pasta, e a versão de antes vira commit.');
    } else if (/^saidas\//.test(f) && f !== 'saidas/README.md') erro(f, 'saidas/ fica fora do Git (é o que as skills geram). git rm --cached, ou mova para a pasta do cliente se for entrega.');
  }
  for (const f of noGit) {
    let s = 0; try { s = fs.statSync(path.join(raiz, f)).size; } catch { continue; }
    if (s > 25 * 1024 * 1024) aviso(f, `arquivo de ${(s / 1048576).toFixed(0)} MB no Git: vídeo e foto pesada pesam em todo clone. Considere tirar do Git depois de entregue.`);
  }

  // 3. Clientes: pasta e tabela batem
  const tabCli = ler(raiz, 'clientes/README.md').split(/\n## Arquivadas/)[0];
  const naTabela = new Map();
  for (const l of tabCli.split(/\r?\n/)) {
    const m = l.match(/^\|\s*`([^`]+?)\/?`\s*\|[^|]*\|\s*([^|]*?)\s*\|/);
    if (m) naTabela.set(m[1], m[2]);
  }
  const pastasCli = [];
  const dirs = (d) => { try { return fs.readdirSync(path.join(raiz, d), { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name); } catch { return []; } };
  for (const d of dirs('clientes')) {
    if (d === '_leads' || d === '_prototipos') { for (const s of dirs(`clientes/${d}`)) if (s !== 'prints') pastasCli.push(`${d}/${s}`); }
    else pastasCli.push(d);
  }
  const vazia = (p) => { const andar = (x) => fs.readdirSync(x, { withFileTypes: true }).every(e => e.isDirectory() && andar(path.join(x, e.name))); try { return andar(p); } catch { return true; } };
  for (const p of pastasCli) {
    const abs = path.join(raiz, 'clientes', p);
    if (vazia(abs)) { aviso(`clientes/${p}/`, 'pasta vazia: apague.'); continue; }
    if (!naTabela.has(p)) erro(`clientes/${p}/`, 'pasta de cliente fora da tabela de clientes/README.md. Ponha a linha (com o conselho, se for regulado) ou, se o cliente saiu, mova para "Arquivadas".');
    if (!fs.existsSync(path.join(abs, 'CLAUDE.md')) && !p.startsWith('_leads/')) aviso(`clientes/${p}/`, 'sem CLAUDE.md (o dossiê, com o estado no topo).');
    if (!p.startsWith('_') && (!fs.existsSync(path.join(abs, 'briefing.md')) || !fs.existsSync(path.join(abs, 'marca.md')))) aviso(`clientes/${p}/`, 'cliente sem briefing.md ou marca.md.');
  }
  for (const p of naTabela.keys()) if (!pastasCli.includes(p)) erro(`clientes/README.md`, `a tabela lista ${p}/, que não existe.`);

  // 4. Conselho sem varredura no hook guarda
  const guarda = ler(raiz, '.claude/hooks/guarda.mjs');
  const comVetos = new Set([...(guarda.match(/const VETOS = \{([\s\S]*?)\n\};/)?.[1].matchAll(/^\s*([A-Z]+):/gm) || [])].map(m => m[1]));
  const daPasta = new Set([...(guarda.match(/const VETOS_DA_PASTA = \{([^}]*)\}/)?.[1].matchAll(/'([^']+)'/g) || [])].map(m => m[1]));
  for (const [p, cons] of naTabela) {
    const k = (cons.match(/\b(CFP|CFO|CFM|CAU|CRBM|COFFITO|COFEN|CRN|OAB|CRECI)\b/) || [])[1];
    if (k && !comVetos.has(k) && !daPasta.has(p)) aviso(`clientes/${p}/`, `conselho ${k} sem lista de termos vetados no hook guarda: o deploy dele sai sem varredura. Pesquise a régua do ${k} e ponha os vetos em .claude/hooks/guarda.mjs.`);
  }

  // 5. Skills: pasta e índice batem
  const indice = ler(raiz, '.claude/skills/README.md').split(/\n## Fora do repositório/)[0];
  const noIndice = new Set([...indice.matchAll(/`([a-z0-9-]+)`/g)].map(m => m[1]));
  const skills = dirs('.claude/skills').filter(s => fs.existsSync(path.join(raiz, '.claude/skills', s, 'SKILL.md')));
  for (const s of skills) {
    const fm = (ler(raiz, `.claude/skills/${s}/SKILL.md`).match(/^---\r?\n([\s\S]*?)\r?\n---/) || [])[1] || '';
    const d = (fm.match(/^description:[ \t]*(.*)$/m) || [])[1];
    if (d === undefined) erro(`.claude/skills/${s}/SKILL.md`, 'sem description no cabeçalho: o Claude não sabe quando chamar a skill.');
    else if (!/^[>|"']/.test(d) && /: | #/.test(d)) erro(`.claude/skills/${s}/SKILL.md`, 'a description tem ": " ou " #" sem aspas, o que quebra o YAML: o Claude Code mostra só o título da skill. Use "description: >-" e o texto na linha de baixo.');
  }
  for (const s of skills) if (!noIndice.has(s)) erro(`.claude/skills/${s}/`, 'skill sem linha em .claude/skills/README.md (estado, o que faz e o veredito).');
  const tabelas = indice.split(/\n## O que saiu/)[0].split(/\n## Os fluxos/)[0] + (indice.split(/\n## Os fluxos[^\n]*\n/)[1]?.split(/\n## Operação/).slice(1).join('\n## Operação') || '');
  const linhasDeSkill = tabelas.split(/\r?\n/).filter(l => /^\| `[a-z0-9-]+`/.test(l)).flatMap(l => [...l.split('|')[1].matchAll(/`([a-z0-9-]+)`/g)].map(m => m[1]));
  const ignorada = (p) => { try { execSync(`git check-ignore -q "${p}"`, { cwd: raiz, stdio: 'ignore' }); return true; } catch { return false; } };
  for (const s of new Set(linhasDeSkill)) if (!skills.includes(s) && !ignorada(`.claude/skills/${s}/`)) aviso('.claude/skills/README.md', `a tabela lista a skill ${s}, que não existe na pasta.`);

  // 6. Codex e Agy em sincronia
  try { execSync('node ferramentas/agentes/sincronizar.mjs --conferir', { cwd: raiz, stdio: 'pipe' }); }
  catch (e) { erro('AGENTS.md', String(e.stdout || '').trim() || 'fora de sincronia: rode npm run agentes.'); }

  // 7. Links nos arquivos de instrução (núcleo, regras, skills, doutrina, índices)
  const ALVO = /^(CLAUDE\.md|README\.md|\.claude\/rules\/.*\.md|\.claude\/skills\/README\.md|\.claude\/skills\/[^/]+\/SKILL\.md|\.claude\/skills\/[^/]+\/references\/[^/]+\.md|_memoria\/[^/]+\.md|_memoria\/(design|conteudo|trafego|prospeccao)\/[^/]+\.md|[^/]+\/README\.md|clientes\/README\.md|referencias\/sites\/README\.md|produtos\/[^/]+\/README\.md)$/;
  // Vale o caminho escrito entre crases ou como alvo de link, que é a convenção da casa; prosa ("site/loja") não conta.
  const TOPO = new RegExp('^(?:' + ['.claude', ...mapa].map(t => t.replace(/[.]/g, '\\.')).join('|') + ')/');
  const arquivadas = [...ler(raiz, 'clientes/README.md').split(/\n## Arquivadas/)[1]?.matchAll(/^\|\s*`([^`]+?)\/?`/gm) || []].map(m => 'clientes/' + m[1]);
  const existe = (base, p) => {
    if (p.includes('*')) { const pre = p.slice(0, p.indexOf('*')); const dir = path.join(base, path.dirname(pre + 'x')); const ini = path.basename(pre + 'x').slice(0, -1); try { return fs.readdirSync(dir).some(n => n.startsWith(ini)); } catch { return false; } }
    return fs.existsSync(path.join(base, p));
  };
  const faltam = new Map();
  for (const f of noGit.filter(f => ALVO.test(f) && !/skills\/kit-/.test(f))) {
    const t = ler(raiz, f);
    const toks = [...t.matchAll(/`([^`\n]+)`/g), ...t.matchAll(/\]\(([^)\s]+)\)/g)].map(m => m[1].trim());
    for (const tok of toks) {
      if (!TOPO.test(tok)) continue;
      const p = tok.replace(/:(§\S*|\d+)$/, '').replace(/#.*$/, '').replace(/\/$/, '');
      if (/AAAA|YYYY|\[|\.\.\.|…|<|>|%|\{/.test(p)) continue;
      if (arquivadas.some(a => p === a || p.startsWith(a + '/'))) continue;
      if (!existe(raiz, p) && !existe(path.join(raiz, path.dirname(f)), p)) faltam.set(p, f);
    }
  }
  if (faltam.size) {
    let ignorados = new Set();
    const pedido = [...faltam.keys()].flatMap(p => [p, p + '/']).join('\n');
    try { ignorados = new Set(execSync('git check-ignore --no-index --stdin', { cwd: raiz, input: pedido, stdio: ['pipe', 'pipe', 'ignore'] }).toString().split(/\r?\n/).filter(Boolean).map(x => x.replace(/\/$/, ''))); } catch { /* nenhum ignorado */ }
    const dentroDeIgnorada = (p) => [...ignorados].some(i => p.startsWith(i + '/'));
    for (const [p, f] of faltam) {
      if (ignorados.has(p) || dentroDeIgnorada(p)) continue;
      const pais = p.split('/').map((_, i, a) => a.slice(0, i + 1).join('/')).slice(0, -1);
      let pai = false; try { pai = pais.some(x => execSync(`git check-ignore -q --no-index "${x}/"`, { cwd: raiz, stdio: 'ignore' }) !== null); } catch { /* não ignorado */ }
      if (!pai) erro(f, `aponta para ${p}, que não existe. Corrija o caminho ou, se a coisa saiu, a linha.`);
    }
  }

  // 8. Subpasta que o README da pasta-mãe não cita (30/11: a marketing/ descrevia pastas que nunca existiram e calava a notas/)
  const pastasGit = new Set();
  for (const f of noGit) { const p = f.split('/'); if (p.length > 2) pastasGit.add(p.slice(0, 2).join('/')); }
  for (const d of [...pastasGit].sort()) {
    const mae = d.split('/')[0];
    if (mae.startsWith('.') || mae === 'clientes' || !mapa.has(mae)) continue;
    const idx = ler(raiz, `${mae}/README.md`) + ler(raiz, `${mae}/CLAUDE.md`);
    if (idx && !idx.includes(d.split('/')[1])) aviso(`${d}/`, `o ${mae}/README.md não diz o que essa pasta guarda. Ponha uma linha lá, ou mova a pasta para o lugar certo.`);
  }

  // 9. Skill citada como `/nome` que não existe mais (30/11: dados/ e equipe/ mandavam usar a /analisar-dados, que saiu em 25/11)
  const NATIVOS = new Set(['loop', 'config', 'fast', 'help', 'clear', 'compact', 'model', 'code-review', 'ultrareview', 'artifacts',
    'schedule', 'init', 'memory', 'mcp', 'agents', 'hooks', 'permissions', 'resume', 'review', 'cost', 'status', 'doctor', 'plugin',
    'skills', 'statusline', 'context', 'export', 'rewind', 'ide', 'theme', 'usage', 'add-dir', 'security-review', 'simplify', 'ship',
    'steward', 'skill-creator', 'deep-research', 'update-config', 'run', 'workflows', 'tasks', 'remote-control', 'login', 'logout']);
  const ALVO_SKILL = /^(CLAUDE\.md|README\.md|\.claude\/rules\/.*\.md|\.claude\/skills\/[^/]+\/(SKILL\.md|references\/[^/]+\.md)|_memoria\/[^/]+\.md|_memoria\/(design|conteudo|trafego|prospeccao)\/[^/]+\.md|[^/]+\/README\.md|equipe\/[^/]+\.md|produtos\/[^/]+\/README\.md)$/;
  // Linha que conta a história ("portado do", "junta o que estava na", "desde 03/11, a /x") não é instrução.
  const SAIU = /aposentad|saiu|saíram|virou|viraram|substitu|antig|engavet|apagad|removid|fundid|\bjunt(a|ou)\b|estava|\bera\b|\beram\b|adaptad|portad|desde \d/i;
  // Caminho de página de site (`/sobre`, `/contato`) não é skill.
  const PAGINAS = new Set(['sobre', 'contato', 'servicos', 'blog', 'obrigado', 'projetos', 'portfolio', 'equipe', 'faq', 'termos',
    'privacidade', 'agenda', 'admin', 'api', 'embed']);
  for (const f of noGit.filter(f => ALVO_SKILL.test(f) && !/skills\/kit-/.test(f))) {
    for (const linha of ler(raiz, f).split(/\r?\n/)) {
      if (SAIU.test(linha)) continue;
      for (const m of linha.matchAll(/`\/([a-z][a-z0-9-]{2,})(?:\s[^`]*)?`/g)) {
        const n = m[1];
        if (NATIVOS.has(n) || PAGINAS.has(n) || fs.existsSync(path.join(raiz, '.claude/skills', n, 'SKILL.md'))) continue;
        if (mapa.has(n) || fs.existsSync(path.join(raiz, n))) continue;
        erro(f, `manda usar a /${n}, que não existe em .claude/skills/. Troque pela skill que faz isso hoje (veja "O que saiu" em .claude/skills/README.md) ou tire a linha.`);
      }
    }
  }

  // 10. Exceções do detector apontando para o nada
  try {
    const cfg = JSON.parse(ler(raiz, '.impeccable/config.json') || '{}');
    const ver = (o) => { if (Array.isArray(o)) o.forEach(ver); else if (o && typeof o === 'object') { if (Array.isArray(o.files)) for (const g of o.files) { const b = g.replace(/\/?\*.*$/, ''); if (b && !fs.existsSync(path.join(raiz, b))) aviso('.impeccable/config.json', `exceção "${o.rule}" aponta para ${g}, que não existe.`); } Object.values(o).forEach(ver); } };
    ver(cfg);
  } catch { aviso('.impeccable/config.json', 'não consegui ler o arquivo como JSON.'); }

  return achados;
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const curto = process.argv.includes('--curto');
  const achados = conferir(RAIZ);
  const erros = achados.filter(a => a.n === 'ERRO'), avisos = achados.filter(a => a.n === 'AVISO');
  console.log(`Organização do HorusOS: ${erros.length} erro(s), ${avisos.length} aviso(s).`);
  for (const a of curto ? erros : [...erros, ...avisos]) console.log(`${a.n.padEnd(5)} ${a.onde}: ${a.msg}`);
  if (!achados.length) console.log('Tudo no lugar.');
  process.exit(erros.length ? 1 : 0);
}
