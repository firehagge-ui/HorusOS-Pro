// Hook PostToolUse (Bash e PowerShell): depois de um deploy, confere cada arquivo que a página publicada chama.
// Home em 200 não prova nada: o Grão da Serra ficou 4h40 sem CSS e sem imagem em 03/11/2026 depois de um deploy "feito".
// Lê a URL na saída do comando, baixa o HTML, testa CSS, JS, imagem e fonte do mesmo site e devolve o resultado como
// contexto. "Feito" só com todos em 200. Não bloqueia nada; qualquer erro do hook sai em silêncio.
const LIMITE = 80;

let entrada = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (c) => { entrada += c; });
process.stdin.on('end', async () => {
  try {
    const dados = JSON.parse(entrada || '{}');
    const cmd = String(dados.tool_input?.command || '');
    // Só o comando que publica de fato. O nome do script num git diff, cat ou grep não conta (26/11/2026: um git diff que
    // citava publicar-dominio.cjs fez o hook baixar endereços soltos da saída).
    if (!/(netlify(\.cmd)?\s+deploy\b|\bvercel(@[\w.-]+)?\s+(deploy\b|--prod\b)|\bnode\s+\S*publicar-dominio)/i.test(cmd)) return;
    const saida = JSON.stringify(dados.tool_response ?? '');
    const urls = [...new Set((saida.match(/https:\/\/[a-z0-9.-]+\.(netlify\.app|vercel\.app|com\.br|com)(\/[^\s"'\\]*)?/gi) || [])
      .filter((u) => !/app\.netlify\.com|vercel\.com\/|github\.com|docs\./i.test(u)))].slice(0, 3);
    if (!urls.length) return;
    const linhas = [];
    for (const url of urls) {
      const pagina = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(15000) });
      if (!pagina.ok) { linhas.push(`${url}: a página responde ${pagina.status}.`); continue; }
      const html = await pagina.text();
      const base = new URL(pagina.url);
      const refs = [...html.matchAll(/(?:src|href)=["']([^"'#]+)["']/gi)].map((m) => m[1])
        .filter((r) => !/^(mailto:|tel:|data:|javascript:|https?:\/\/(wa\.me|api\.whatsapp|www\.instagram|instagram|maps\.|www\.google|fonts\.googleapis))/i.test(r))
        .map((r) => { try { return new URL(r, base); } catch { return null; } })
        .filter((u) => u && u.host === base.host && /\.(css|js|mjs|png|jpe?g|webp|avif|gif|svg|ico|woff2?|ttf|otf|mp4|webm|json|xml|txt|pdf)$/i.test(u.pathname));
      const unicos = [...new Map(refs.map((u) => [u.href, u])).values()].slice(0, LIMITE);
      const falhas = [];
      await Promise.all(unicos.map(async (u) => {
        try { const r = await fetch(u, { method: 'GET', redirect: 'follow', signal: AbortSignal.timeout(12000) }); if (r.status !== 200) falhas.push(`${r.status} ${u.pathname}`); }
        catch (e) { falhas.push(`erro ${u.pathname}`); }
      }));
      linhas.push(falhas.length
        ? `${url}: ${falhas.length} de ${unicos.length} arquivos fora do 200 (${falhas.slice(0, 12).join(', ')}). Não diga "feito" antes de corrigir.`
        : `${url}: ${unicos.length} arquivos conferidos, todos em 200.`);
    }
    process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PostToolUse', additionalContext: 'CONFERÊNCIA DO DEPLOY (automática). ' + linhas.join(' ') } }));
  } catch { /* silencioso */ }
});
