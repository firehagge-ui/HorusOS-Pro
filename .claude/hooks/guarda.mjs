// Hook PreToolUse (Bash e PowerShell): as travas que não podem depender de memória viram código.
// 1. Zip de deploy só por python zipfile: o Compress-Archive grava "assets\arquivo" e a Netlify não cria a pasta.
// 2. _gestao/ fica fora do Git: apagar lá não tem volta, então só com o ok do Marcelo escrito no comando.
// 3. Push forçado no main não passa.
// 4. Deploy de cliente regulado passa por uma varredura dos termos que o conselho dele veta.
// Desvio deliberado: o comentário "# ok-do-marcelo" (itens 2 e 3) ou "# compliance-ok" (item 4) no comando, visível no
// histórico. Qualquer erro do próprio hook libera o comando (o hook nunca trava o trabalho por defeito dele).
import fs from 'node:fs';
import path from 'node:path';

// Quem é regulado sai da tabela de clientes/README.md (coluna Conselho): cliente novo entra sem mexer aqui.
// Conselho sem lista de vetos abaixo passa sem varredura, e o `npm run organizacao` avisa a lacuna.
const VETOS = {
  CFP: [/depoimentos?/i, /o que (dizem|falam) (os |nossos )?pacientes/i, /avalia[cç](ão|ões) de pacientes/i, /garant(ia|imos|ido)/i, /\bcura\b/i],
  CFO: [/antes e depois/i, /depoimentos?/i, /garant(ia|imos|ido)/i, /sem dor/i, /o melhor (dentista|consult[óo]rio|cl[íi]nica)/i, /promo[cç][ãa]o/i],
};
// Trava de uma pasta só: o acordo da Débora com o CAU (regra 5.2.2) tira a Horus do material dela.
const VETOS_DA_PASTA = { 'debora-reis': [/\bH[óo]rus\b/] };
export const CONSELHOS = /\b(CFP|CFO|CFM|CAU|CRBM|COFFITO|COFEN|CRN|OAB|CRECI)\b/;
export const temVarredura = (cliente, conselho) => vetosDe(cliente, conselho).length > 0;

export function regulados(raiz) {
  const mapa = {};
  try {
    const t = fs.readFileSync(path.join(raiz, 'clientes', 'README.md'), 'utf8').split(/\n## Arquivadas/)[0];
    for (const l of t.split(/\r?\n/)) {
      const m = l.match(/^\|\s*`([^`]+?)\/?`\s*\|[^|]*\|\s*([^|]*?)\s*\|/);
      const k = m && (m[2].match(CONSELHOS) || [])[1];
      if (k) mapa[m[1]] = k;
    }
  } catch { /* sem a tabela, vale a lista mínima abaixo */ }
  if (!Object.keys(mapa).length) Object.assign(mapa, { 'aion-psicologia': 'CFP', 'mayara-barros': 'CFP', 'debora-reis': 'CAU' });
  return mapa;
}
function vetosDe(cliente, conselho) { return [...(VETOS[conselho] || []), ...(VETOS_DA_PASTA[cliente] || [])]; }

const negar = (motivo) => {
  process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: 'deny', permissionDecisionReason: motivo } }));
  process.exit(0);
};

function textoDosHtml(dir, limite = 400) {
  const achados = [];
  (function andar(d) {
    let es; try { es = fs.readdirSync(d, { withFileTypes: true }); } catch { return; }
    for (const e of es) {
      if (achados.length >= limite) return;
      const p = path.join(d, e.name);
      if (e.isDirectory()) { if (!/^(node_modules|\.git|versoes|antes-.*|_publish|\.vercel|\.netlify)$/.test(e.name)) andar(p); }
      else if (/\.html?$/i.test(e.name)) achados.push(p);
    }
  })(dir);
  return achados;
}

function varrer(raiz, cliente, conselho) {
  const achados = [];
  for (const arq of textoDosHtml(path.join(raiz, 'clientes', cliente))) {
    let t; try { t = fs.readFileSync(arq, 'utf8'); } catch { continue; }
    const texto = t.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ').replace(/<!--[\s\S]*?-->/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
    for (const re of vetosDe(cliente, conselho)) {
      const m = texto.match(re);
      if (m) achados.push(`${path.relative(raiz, arq).replace(/\\/g, '/')}: "…${texto.slice(Math.max(0, m.index - 40), m.index + 50).trim()}…"`);
      if (achados.length >= 6) return { conselho, achados };
    }
  }
  return { conselho, achados };
}

let entrada = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (c) => { entrada += c; });
process.stdin.on('end', () => {
  try {
    const dados = JSON.parse(entrada || '{}');
    const cmd = String(dados.tool_input?.command || '');
    if (!cmd) return;
    const raiz = process.env.CLAUDE_PROJECT_DIR || dados.cwd || process.cwd();
    const okMarcelo = /#\s*ok-do-marcelo/i.test(cmd);

    if (/\bCompress-Archive\b/i.test(cmd)) negar('Zip de deploy só por python zipfile, com barra normal. O Compress-Archive grava "assets\\arquivo" e a Netlify não cria a pasta (Grão da Serra ficou 4h40 sem CSS em 03/11).');

    const apaga = /(\brm\b|\brmdir\b|\bRemove-Item\b|\bdel\b|\brd\b|\bri\b|unlink|rimraf|shutil\.rmtree|os\.remove)/i;
    if (apaga.test(cmd) && /_gestao/.test(cmd) && !okMarcelo) negar('_gestao/ fica fora do Git: apagar lá não tem volta. Apague só o que o Marcelo pediu, arquivo por arquivo, e escreva "# ok-do-marcelo" no comando depois de ele confirmar.');

    if (/\bgit\s+push\b/.test(cmd) && /(\s--force\b|\s-f\b|--force-with-lease)/.test(cmd) && /\b(main|master)\b/.test(cmd) && !okMarcelo) negar('Push forçado no main não passa. Se for mesmo o caso, peça o ok do Marcelo e escreva "# ok-do-marcelo" no comando.');

    const deploy = /(netlify(\.cmd)?\s+deploy|\bvercel\b|publicar-dominio|\bdeploy\b|surge\s)/i;
    if (deploy.test(cmd) && !/#\s*compliance-ok/i.test(cmd)) {
      const alvo = `${cmd} ${dados.cwd || ''}`.replace(/\\/g, '/');   // vale o caminho no comando ou a pasta de onde ele roda
      for (const [cliente, conselho] of Object.entries(regulados(raiz))) {
        if (!alvo.includes(`clientes/${cliente}`) || !temVarredura(cliente, conselho)) continue;
        const { achados } = varrer(raiz, cliente, conselho);
        if (achados.length) negar(`Deploy de cliente regulado (${cliente}, ${conselho}) com termo que o conselho veta:\n- ${achados.join('\n- ')}\nCorrija o texto, ou, se o termo estiver certo no contexto (por exemplo, "não publicamos depoimentos"), mostre os trechos ao Marcelo e escreva "# compliance-ok" no comando.`);
      }
    }
  } catch { /* defeito do hook nunca trava o trabalho */ }
});
