/* Contador de visitas: sem cookie e sem dado pessoal. Conta páginas abertas e cliques de contato. */
(function () {
  var D = 'deborareisarquitetura.com.br', U = 'https://zzkawmjpjhluiztemlmr.supabase.co/rest/v1/rpc/site_evento', K = 'sb_publishable_pMYFoXHwNknV8IOhtBF2Pg_yzLbIoth';
  var h = location.hostname.replace(/^www\./, '');
  try {
    if (location.hash === '#n') { localStorage.setItem('n', '1'); history.replaceState(null, '', location.pathname + location.search); }
    if (localStorage.getItem('n')) return;
  } catch (e) {}
  if (h !== D || navigator.webdriver) return;
  var cel = Math.min(screen.width, innerWidth) < 760 ? 'celular' : 'computador';
  var caminho = location.pathname.replace(/\.html$/, '').replace(/\/index$/, '/') || '/';
  function manda(tipo, extra) {
    var b = { p_site: 'deborareis', p_tipo: tipo, p_caminho: caminho, p_dispositivo: cel };
    for (var k in extra) b[k] = extra[k];
    try {
      fetch(U, { method: 'POST', keepalive: true, headers: { apikey: K, Authorization: 'Bearer ' + K, 'Content-Type': 'application/json' }, body: JSON.stringify(b) })
        .catch(function () {});
    } catch (e) {}
  }
  var nova = true;
  try { nova = !sessionStorage.getItem('v'); sessionStorage.setItem('v', '1'); } catch (e) {}
  var origem = null;
  if (nova) {
    var q = /[?&]utm_source=([^&]+)/.exec(location.search), r = '';
    try { r = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, '') : ''; } catch (e) {}
    origem = q ? decodeURIComponent(q[1]) : r === D ? null : r || 'direto';
  }
  manda('visita', { p_nova: nova, p_origem: origem });
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[href]');
    if (!a) return;
    var u = a.getAttribute('href');
    var t = /wa\.me|whatsapp\.com/.test(u) ? 'whatsapp'
      : /instagram\.com/.test(u) ? 'instagram'
      : /^tel:/.test(u) ? 'telefone'
      : /^mailto:/.test(u) ? 'email'
      : /google\.[a-z.]+\/maps|maps\.app\.goo|g\.page|search\.google/.test(u) ? 'google' : '';
    if (t) manda(t, {});
  }, true);
})();
