// Protótipo da tela Funis do Hounder (16/11/2026; rodada 3 no mesmo dia).
// O desenho (cartões e ligações) é o modelo deste arquivo; o Drawflow só desenha e arrasta.
// O que você muda fica guardado neste navegador (localStorage). Ainda sem banco: é o passo 1 do PLANO-FUNIS.md.
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const CHAVE = 'hounder-funis-proto-v1';
  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const I = (d, extra = '') => `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}${extra}</svg>`;
  const TIPOS = {
    etapa: { nome: 'Etapa', icone: I('<circle cx="8" cy="8" r="5.8"/><path d="m5.6 8.2 1.7 1.7 3.2-3.5"/>'), padrao: 'futuro', novo: 'Nova etapa' },
    auto: { nome: 'Automação', icone: I('<path d="M9.2 1.6 3.6 9h4l-.9 5.4L12.4 7h-4z"/>'), padrao: 'falta', novo: 'Nova automação' },
    msg: { nome: 'Mensagem', icone: I('<path d="M2.4 3.4h11.2v7.4H7.2l-3 2.6v-2.6H2.4z"/>'), padrao: 'futuro', novo: 'Nova mensagem' },
    conteudo: { nome: 'Posts', icone: I('<rect x="2.3" y="2.3" width="4.9" height="4.9" rx="1"/><rect x="8.8" y="2.3" width="4.9" height="4.9" rx="1"/><rect x="2.3" y="8.8" width="4.9" height="4.9" rx="1"/><rect x="8.8" y="8.8" width="4.9" height="4.9" rx="1"/>'), padrao: 'futuro', novo: 'Novos posts' },
    decisao: { nome: 'Decisão', icone: I('<path d="M8 1.8 14.2 8 8 14.2 1.8 8z"/>'), padrao: 'voce', novo: 'Nova decisão' },
    oferta: { nome: 'Oferta', icone: I('<path d="M2.4 2.4h5.2l6 6-5.2 5.2-6-6z"/>', '<circle cx="5.4" cy="5.4" r=".9" fill="currentColor" stroke="none"/>'), padrao: 'hipotese', novo: 'Nova oferta' },
    fase: { nome: 'Estágio', icone: I('<path d="M2 3h12l-4.6 5.4V13l-2.8-1.4V8.4z"/>'), padrao: 'fase', novo: 'Novo estágio' },
  };
  const ICONE_ENVIAR = I('<path d="M14 2 7.3 8.7M14 2 9.8 14l-2.5-5.3L2 6.2z"/>');
  const ESTADOS = {
    feito: 'Feito', andando: 'Andando', voce: 'Sua vez', espera: 'Com outra pessoa', agendado: 'Tem data', futuro: 'Depois',
    fechado: 'De boca', hipotese: 'Hipótese', sozinho: 'Roda sozinho', botao: 'Você aperta', desligada: 'Desligada', falta: 'Não existe', fase: '',
  };
  const ESTADOS_DO_TIPO = {
    etapa: ['feito', 'andando', 'voce', 'espera', 'agendado', 'futuro'],
    auto: ['sozinho', 'botao', 'agendado', 'desligada', 'falta'],
    msg: ['feito', 'voce', 'espera', 'futuro'],
    conteudo: ['futuro', 'voce', 'espera', 'agendado', 'feito'],
    decisao: ['voce', 'espera', 'futuro', 'feito'],
    oferta: ['fechado', 'hipotese', 'feito'],
    fase: ['fase'],
  };
  const rotuloEstado = (c) => {
    if (c.estado === 'espera' && c.quem) return c.quem;
    if (c.tipo === 'msg' && c.estado === 'feito') return 'Enviada';
    if (c.tipo === 'conteudo' && c.estado === 'feito') return 'Publicados';
    if (c.tipo === 'decisao' && c.estado === 'feito') return 'Decidido';
    if (c.tipo === 'oferta' && c.estado === 'feito') return 'Fechado';
    return ESTADOS[c.estado] ?? '';
  };
  // Posts: o quadradinho cinza vira cor quando o post existe. No Hounder, o estado vem da tela Instagram.
  const ORDEM_POST = ['falta', 'esboco', 'aprovado', 'agendado', 'publicado'];
  const SITU_POST = { falta: 'Ainda não existe', esboco: 'Esboço', aprovado: 'Aprovado', agendado: 'Agendado', publicado: 'Publicado' };
  const PRONTO = ['aprovado', 'agendado', 'publicado'];
  const enviada = (m) => /^Enviada/.test(m.situacao || '');
  const semValor = (v) => v == null || v === '';

  /* ------------------------------ estado ------------------------------ */
  let guardado = {};
  try { guardado = JSON.parse(localStorage.getItem(CHAVE) || '{}') || {}; } catch { guardado = {}; }
  let base = null;        // o funil original (dados.js)
  let funil = null;       // a cópia que você mexe
  let editor = null;
  let carregando = false;
  let aberto = null;      // id do cartão aberto na gaveta
  let visao = 'funil';    // 'funil' = os números das cinco perguntas; 'mapa' = o canvas de cartões
  try { visao = localStorage.getItem(`${CHAVE}-visao`) === 'mapa' ? 'mapa' : 'funil'; } catch { /* sem armazenamento */ }
  const paraDf = new Map();   // id do cartão -> id do nó no Drawflow
  const paraCartao = new Map();
  const canvas = $('#canvas');
  const gaveta = $('#gaveta');

  // Rodada 3 (16/11): os cartões novos entram no desenho que você já mexeu, sem apagar o que você mudou.
  const NOVOS = { debora: { cartoes: ['a_contato', 'a_projeto', 'p_gratis', 'p_mes'], tirar: [['o_dez', 'case']] } };
  function migrar() {
    if (guardado._v === 3) return;
    for (const f of window.FUNIS) {
      const g = guardado[f.id];
      if (!g?.cartoes) continue;
      g.ligacoes ||= [];
      for (const c of g.cartoes) {
        const b = f.cartoes.find((x) => x.id === c.id);
        if (b) for (const k of Object.keys(b)) if (!(k in c)) c[k] = structuredClone(b[k]);
      }
      const novos = NOVOS[f.id]?.cartoes || [];
      const tem = new Set(g.cartoes.map((c) => c.id));
      for (const id of novos) if (!tem.has(id)) { const b = f.cartoes.find((x) => x.id === id); if (b) g.cartoes.push(structuredClone(b)); }
      // abre lugar pros cartões novos e pro número que o "Medir o Instagram" ganhou
      const caso = g.cartoes.find((c) => c.id === 'case');
      if (f.id === 'debora' && caso && caso.x === 1000 && caso.y === 860) caso.x = 1320;
      // o vídeo pago depende da medição de 90 dias: passa a sair dela, uma coluna à direita
      const video = g.cartoes.find((c) => c.id === 'o_video');
      if (f.id === 'debora' && video && video.x === 2280 && video.y === 1270) {
        video.x = 2600; video.y = 1080;
        const i = g.ligacoes.findIndex(([x, y]) => x === 'o_insta' && y === 'o_video');
        if (i >= 0) g.ligacoes[i] = ['medir90', 'o_video'];
      }
      for (const [a, b] of NOVOS[f.id]?.tirar || []) g.ligacoes = g.ligacoes.filter(([x, y]) => !(x === a && y === b));
      for (const l of f.ligacoes) {
        if (!(novos.includes(l[0]) || novos.includes(l[1]))) continue;
        if (!g.ligacoes.some(([x, y]) => x === l[0] && y === l[1])) g.ligacoes.push([...l]);
      }
    }
    guardado._v = 3;
    try { localStorage.setItem(CHAVE, JSON.stringify(guardado)); } catch { /* sem armazenamento */ }
  }

  let tSalvar = null;
  const salvar = () => {
    clearTimeout(tSalvar);
    tSalvar = setTimeout(() => {
      guardado[funil.id] = { cartoes: funil.cartoes, ligacoes: funil.ligacoes };
      try { localStorage.setItem(CHAVE, JSON.stringify(guardado)); } catch { /* navegador sem armazenamento: segue sem guardar */ }
    }, 250);
  };
  const cartao = (id) => funil.cartoes.find((c) => c.id === id);
  const noDe = (id) => document.getElementById(`node-${paraDf.get(id)}`);

  let tAviso = null;
  function avisar(txt) {
    const a = $('#aviso');
    a.textContent = txt;
    a.hidden = false;
    clearTimeout(tAviso);
    tAviso = setTimeout(() => { a.hidden = true; }, 5200);
  }

  /* ------------------------------ desenho do cartão ------------------------------ */
  function htmlCartao(c) {
    const t = TIPOS[c.tipo] || TIPOS.etapa;
    const est = rotuloEstado(c);
    const topo = `<div class="c-topo"><span class="c-tipo">${t.icone}${esc(t.nome)}</span>${est ? `<span class="c-estado"><i></i>${esc(est)}</span>` : ''}</div>`;
    const nMsg = (c.mensagens || []).length;
    const nAtras = (c.tarefas || []).filter((x) => x.atrasada).length;
    if (c.tipo === 'fase') {
      const zero = String(c.num ?? '').trim() === '0';
      return `<div class="cartao fase">${topo}<div class="c-titulo">${esc(c.titulo)}</div><div class="c-numzao${zero ? ' zero' : ''}">${esc(c.num ?? '')}</div>${c.linha ? `<div class="c-linha">${esc(c.linha)}</div>` : ''}</div>`;
    }
    // Automação se lê como frase: quando acontece isso, o Hounder faz aquilo.
    const corpo = (c.quando != null || c.entao != null)
      ? `<div class="c-qe"><span>Quando</span>${esc(c.quando || '…')}</div><div class="c-qe"><span>Então</span>${esc(c.entao || '…')}</div>`
      : (c.linha ? `<div class="c-linha">${esc(c.linha)}</div>` : '');
    const med = c.medida ? `<div class="c-medida${semValor(c.medida.val) ? ' falta' : ''}"><span>${esc(c.medida.rot)}</span><b>${semValor(c.medida.val) ? 'não medido' : esc(c.medida.val)}</b></div>` : '';
    const temPosts = Array.isArray(c.posts);
    const posts = temPosts ? `<div class="c-posts">${c.posts.map((p) => `<i class="${esc(p.e)}" title="${esc(p.t)}: ${esc(SITU_POST[p.e] || p.e)}"></i>`).join('')}</div>` : '';
    const prontos = temPosts ? c.posts.filter((p) => PRONTO.includes(p.e)).length : 0;
    const podeEnviar = c.tipo === 'msg' && c.estado === 'voce' && (c.mensagens || []).some((m) => !enviada(m) && (m.texto || '').trim());
    const pe = [
      c.num ? `<span class="c-num">${esc(c.num)}</span>` : '',
      temPosts ? `<span>${prontos} de ${c.posts.length} prontos</span>` : '',
      c.atraso ? `<span class="c-atraso">atrasada desde ${esc(c.atraso)}</span>` : '',
      !c.atraso && nAtras ? `<span class="c-atraso">${nAtras} ${nAtras > 1 ? 'tarefas atrasadas' : 'tarefa atrasada'}</span>` : '',
      c.data ? `<span>${esc(c.data)}</span>` : '',
      nMsg ? `<span title="Mensagens dentro do cartão">${TIPOS.msg.icone}${nMsg}</span>` : '',
      podeEnviar ? `<span class="c-enviar" data-enviar title="Abre a mensagem pra você enviar">${ICONE_ENVIAR}Enviar</span>` : '',
    ].join('');
    return `<div class="cartao">${topo}<div class="c-titulo">${esc(c.titulo)}</div>${corpo}${med}${posts}<div class="c-pe">${pe}</div></div>`;
  }
  function pintarNo(c) {
    const no = noDe(c.id);
    if (!no) return;
    no.dataset.estado = c.estado;
    no.dataset.tipo = c.tipo;
    no.tabIndex = 0;
    no.setAttribute('role', 'button');
    no.setAttribute('aria-label', `${(TIPOS[c.tipo] || TIPOS.etapa).nome}: ${c.titulo}. ${rotuloEstado(c)}`);
  }
  function refrescarNo(c) {
    const no = noDe(c.id);
    if (!no) return;
    $('.drawflow_content_node', no).innerHTML = htmlCartao(c);
    pintarNo(c);
    editor.updateConnectionNodes(no.id);
  }

  // Linha cheia: já aconteceu ou anda sozinho. Tracejada: ainda depende de alguém.
  function linhaCheia(de, para) {
    if (!de || !para) return false;
    if (para.estado === 'feito' || para.estado === 'andando') return true;
    if (de.tipo === 'auto' && de.estado === 'sozinho') return true;
    if (para.tipo === 'auto' && (para.estado === 'sozinho' || para.estado === 'agendado')) return true;
    return false;
  }
  function pintarLinhas() {
    for (const [a, b] of funil.ligacoes) {
      const svg = $(`.connection.node_out_node-${paraDf.get(a)}.node_in_node-${paraDf.get(b)}`, canvas);
      if (!svg) continue;
      const de = cartao(a), para = cartao(b);
      svg.classList.toggle('pend', !linhaCheia(de, para));
      svg.classList.toggle('vez', !!para && para.estado === 'voce');
    }
  }

  /* ------------------------------ lista da esquerda, cabeçalho e números do topo ------------------------------ */
  function desenharContas() {
    const grupos = new Map();
    const pos = (g, h) => { if (!grupos.has(g)) grupos.set(g, []); grupos.get(g).push(h); };
    for (const f of window.FUNIS) {
      const cs = f.id === funil?.id ? funil.cartoes : (guardado[f.id]?.cartoes || f.cartoes);
      const vez = cs.filter((c) => c.estado === 'voce').length;
      pos(f.grupo || 'Funis', `<button type="button" class="ct" data-funil="${f.id}"${f.id === funil?.id ? ' aria-current="page"' : ''}>
        <span class="ct-nome">${esc(f.nome)}</span><span class="ct-sub">${esc(f.lista || f.modelo)}</span>
        ${vez ? `<span class="ct-vez" title="${vez} ${vez > 1 ? 'cartões' : 'cartão'} na sua vez">${vez}</span>` : ''}</button>`);
    }
    for (const s of window.SEM_MAPA || []) pos(s.grupo, `<div class="ct off" title="Ainda sem mapa"><span class="ct-nome">${esc(s.nome)}</span><span class="ct-sub">${esc(s.lista)}</span></div>`);
    $('#contas').innerHTML = [...grupos].map(([g, itens]) => `<div class="contas-grupo"><h2>${esc(g)}</h2>${itens.join('')}</div>`).join('')
      + '<p class="contas-pe">Cliente novo nasce do modelo Cliente: as mesmas faixas e os mesmos cartões, com os dados dele.</p>';
  }
  function desenharContagens() {
    const n = (...es) => funil.cartoes.filter((c) => es.includes(c.estado)).length;
    const conta = { feito: n('feito'), voce: n('voce'), espera: n('espera'), agendado: n('agendado'), sozinho: n('sozinho'), hipotese: n('hipotese', 'falta') };
    $$('#legenda [data-n]').forEach((b) => { b.textContent = String(conta[b.dataset.n] ?? ''); });
    desenharContas();
  }
  function desenharCabecalho() {
    $('#conta-nome').textContent = base.nome;
    $('#conta-sub').textContent = base.cab || base.sub || '';
    $('#placar').innerHTML = (base.placar || []).map((p) => {
      const falta = semValor(p.val);
      return `<div class="pl${falta ? ' falta' : ''}${p.tom ? ` ${p.tom}` : ''}"><small>${esc(p.rot)}</small><b>${falta ? 'Não medido' : esc(p.val)}</b>${p.obs ? `<span>${esc(p.obs)}</span>` : ''}</div>`;
    }).join('');
  }

  /* ------------------------------ câmera ------------------------------ */
  // De longe o cartão encolhe pra título, estado e número (ver "de longe" no CSS). Mudou o tamanho: refaz as linhas.
  const LONGE = 0.62;
  function aoZoom(z) {
    const longe = z < LONGE;
    if (canvas.classList.contains('longe') === longe) return;
    canvas.classList.toggle('longe', longe);
    requestAnimationFrame(() => funil?.cartoes.forEach((c) => { const no = noDe(c.id); if (no) editor.updateConnectionNodes(no.id); }));
  }
  function aplicarCamera(z, x, y) {
    editor.zoom = z; editor.zoom_last_value = z; editor.canvas_x = x; editor.canvas_y = y;
    editor.precanvas.style.transform = `translate(${x}px, ${y}px) scale(${z})`;
    aoZoom(z);
  }
  function verTudo() {
    if (!funil.cartoes.length) return;
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;   // o Mapa está escondido: enquadra quando abrir
    const cx = r.width / 2, cy = r.height / 2;
    const caixas = funil.cartoes.map((c) => { const no = noDe(c.id); return { x: c.x, y: c.y, w: no?.offsetWidth || 248, h: no?.offsetHeight || 150 }; });
    const x0 = Math.min(...caixas.map((b) => b.x)), y0 = Math.min(...caixas.map((b) => b.y)) - 44;
    const x1 = Math.max(...caixas.map((b) => b.x + b.w)), y1 = Math.max(...caixas.map((b) => b.y + b.h));
    if (r.width < 760) {
      // No celular o mapa inteiro fica ilegível: abre no começo do funil, num zoom que dá pra ler.
      const z = 0.62;
      const primeiro = funil.cartoes.reduce((a, b) => (b.x < a.x ? b : a));
      aplicarCamera(z, 14 - cx - (primeiro.x - cx) * z, 70 - cy - (primeiro.y - cy) * z);
      return;
    }
    const folgaTopo = $('#dica').hidden ? 44 : 98, folgaBase = 70, margem = 28;
    const z = Math.max(0.25, Math.min(1, (r.width - margem * 2) / (x1 - x0), (r.height - folgaTopo - folgaBase) / (y1 - y0)));
    const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
    const alvoY = folgaTopo + (r.height - folgaTopo - folgaBase) / 2;
    aplicarCamera(z, -(mx - cx) * z, alvoY - cy - (my - cy) * z);
  }
  const noCentro = () => {
    const r = canvas.getBoundingClientRect();
    return { x: r.width / 2 - editor.canvas_x / editor.zoom, y: r.height / 2 - editor.canvas_y / editor.zoom };
  };

  /* ------------------------------ montar o funil ------------------------------ */
  function porNoCanvas(c) {
    const id = editor.addNode(c.id, 1, 1, c.x, c.y, 'no-funil', {}, htmlCartao(c));
    paraDf.set(c.id, String(id));
    paraCartao.set(String(id), c.id);
    pintarNo(c);
  }
  function montar(id) {
    base = window.FUNIS.find((f) => f.id === id) || window.FUNIS[0];
    const g = guardado[base.id];
    funil = { id: base.id, cartoes: structuredClone(g?.cartoes || base.cartoes), ligacoes: structuredClone(g?.ligacoes || base.ligacoes) };
    fecharGaveta();
    carregando = true;
    editor.clear();
    paraDf.clear(); paraCartao.clear();
    for (const f of base.faixas || []) {
      const d = document.createElement('div');
      d.className = 'faixa'; d.textContent = f.nome; d.style.left = `${f.x}px`; d.style.top = `${f.y - 40}px`;
      editor.precanvas.appendChild(d);
    }
    funil.cartoes.forEach(porNoCanvas);
    funil.ligacoes = funil.ligacoes.filter(([a, b]) => paraDf.has(a) && paraDf.has(b));
    for (const [a, b] of funil.ligacoes) editor.addConnection(paraDf.get(a), paraDf.get(b), 'output_1', 'input_1');
    carregando = false;
    pintarLinhas();
    desenharCabecalho();
    desenharContagens();
    desenharNumeros();
    requestAnimationFrame(verTudo);
  }

  /* ------------------------------ visão Funil: o caminho com números e as cinco perguntas ------------------------------ */
  const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);
  const medido = (e) => typeof e.n === 'number';
  // O caminho: cada etapa com o número dela, quanto passa de uma pra outra e quem para no meio (o jeito da Funnelytics).
  function htmlCaminho(b) {
    const et = b.etapas;
    // A pior passagem só aparece quando todas as etapas estão medidas: com etapa sem número, ninguém sabe qual é a pior.
    let pior = -1, piorTaxa = 101;
    if (et.filter((e) => e.valor == null).every(medido)) et.forEach((e, i) => {
      const ant = et[i - 1];
      if (!ant || !medido(e) || !medido(ant) || ant.n < 5) return;
      const t = pct(e.n, ant.n);
      if (t < piorTaxa) { piorTaxa = t; pior = i; }
    });
    const no = (e) => {
      if (e.valor != null) return `<div class="cam-no dinheiro${/^R\$\s*0$/.test(e.valor) ? ' zero' : ''}"><small>${esc(e.nome)}</small><b>${esc(e.valor)}</b></div>`;
      if (!medido(e)) return `<div class="cam-no falta"><small>${esc(e.nome)}</small><b>não medido</b></div>`;
      return `<div class="cam-no${e.n === 0 ? ' zero' : ''}"><small>${esc(e.nome)}</small><b>${e.n}</b></div>`;
    };
    const seta = (e, i) => {
      const ant = et[i - 1];
      const taxa = ant && medido(e) && medido(ant) && ant.n > 0 ? `${pct(e.n, ant.n)}%` : '';
      return `<div class="cam-seta${i === pior ? ' pior' : ''}"><span class="cam-pct">${taxa}</span><i></i><span class="cam-perda${e.tom === 'espera' ? ' espera' : ''}">${esc(e.perda || '')}</span></div>`;
    };
    const orig = b.origens
      ? `<div class="cam-orig">${b.origens.map((o) => `<div class="cam-o${medido(o) ? '' : ' falta'}"><b>${esc(o.nome)}</b><span>${medido(o) ? o.n : 'não medido'}</span>${o.rot ? `<small>${esc(o.rot)}</small>` : ''}</div>`).join('')}</div>`
      : '';
    const corpo = et.map((e, i) => `${i > 0 || orig ? seta(e, i) : ''}${no(e)}`).join('');
    const notas = [...(b.origens || []), ...et].filter((e) => e.nota).map((e) => `<li><b>${esc(e.nome)}:</b> ${esc(e.nota)}</li>`).join('');
    const frasePior = pior > 0 ? `<p class="cam-pior">Onde mais se perde: de "${esc(et[pior - 1].nome)}" pra "${esc(et[pior].nome)}" só ${piorTaxa}% avançam.</p>` : '';
    return `<section class="num-sec cam-sec"><h2>${esc(b.titulo)}</h2><div class="cam">${orig}${corpo}</div>${frasePior}${notas ? `<ul class="cam-notas">${notas}</ul>` : ''}</section>`;
  }
  function htmlBloco(b) {
    if (b.tipo === 'caminho') return htmlCaminho(b);
    if (b.tipo === 'perdas') return `<section class="num-sec"><h2>${esc(b.titulo)}</h2>${b.itens.map((p) => `<div class="perda"><b>${p.n}</b><div><p>${esc(p.motivo)}</p><small>${esc(p.quem)}</small></div></div>`).join('')}</section>`;
    if (b.tipo === 'conta') {
      const nome = { boca: 'De boca', hipotese: 'Hipótese', recebido: 'Recebido' };
      return `<section class="num-sec"><h2>${esc(b.titulo)}</h2><div class="conta-tab">${b.itens.map((c) => `<div class="conta-linha ${c.estado}"><span class="selo ${c.estado}"><i></i>${nome[c.estado] || ''}</span><div><h3>${esc(c.item)}</h3><p>${esc(c.obs)}</p></div><b>${esc(c.valor)}</b></div>`).join('')}${b.pe ? `<div class="conta-pe">${esc(b.pe)}</div>` : ''}</div></section>`;
    }
    return '';
  }
  function desenharNumeros() {
    const N = base.numeros;
    if (!N) { $('#numeros').innerHTML = ''; return; }
    const cam = N.blocos.find((b) => b.tipo === 'caminho');
    const resto = N.blocos.filter((b) => b !== cam);
    $('#numeros').innerHTML = `<div class="num-wrap">
      <header class="num-cab"><h1>${esc(N.titulo)}<small>${esc(N.periodo)}</small></h1><p>${esc(N.sub)}</p></header>
      ${cam ? htmlCaminho(cam) : ''}
      <div class="num-grade">
        <div class="num-col">
          <section class="num-sec"><h2>As cinco perguntas</h2><ol class="perg">${N.perguntas.map((q) => `<li><div><h3>${esc(q.p)}</h3>${q.falta ? '<span class="nao">Não medido</span>' : ''}<p>${esc(q.r)}</p></div></li>`).join('')}</ol></section>
        </div>
        <div class="num-col">
          ${resto.map(htmlBloco).join('')}
          ${N.medir ? `<section class="num-sec"><h2>${esc(N.medir.titulo)}</h2><ul class="medir">${N.medir.itens.map((m) => `<li>${esc(m)}</li>`).join('')}</ul></section>` : ''}
          <button type="button" class="num-ir" data-ir-mapa>Ver o mapa: onde estamos e pra onde vamos</button>
        </div>
      </div>
    </div>`;
    $('#numeros').scrollTop = 0;
  }
  function mostrarVisao(v) {
    visao = v === 'mapa' ? 'mapa' : 'funil';
    try { localStorage.setItem(`${CHAVE}-visao`, visao); } catch { /* sem armazenamento */ }
    $$('.visao button').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.visao === visao)));
    $('.conta').dataset.visao = visao;
    $('#numeros').hidden = visao !== 'funil';
    $('#palco').hidden = visao !== 'mapa';
    if (visao === 'funil') { fecharGaveta(); return; }
    // Com o Mapa escondido o navegador mede tudo como zero: ao abrir, refaz as linhas e só então enquadra.
    requestAnimationFrame(() => {
      funil.cartoes.forEach((c) => { const no = noDe(c.id); if (no) editor.updateConnectionNodes(no.id); });
      verTudo();
    });
  }

  /* ------------------------------ gaveta ------------------------------ */
  const ajustar = (ta) => { ta.style.height = 'auto'; ta.style.height = `${ta.scrollHeight + 2}px`; };
  function fecharGaveta() {
    aberto = null;
    gaveta.hidden = true;
    gaveta.innerHTML = '';
  }
  function abrirGaveta(id, focoNoTitulo = false) {
    const c = cartao(id);
    if (!c) return;
    aberto = id;
    const t = TIPOS[c.tipo] || TIPOS.etapa;
    const estados = ESTADOS_DO_TIPO[c.tipo] || ESTADOS_DO_TIPO.etapa;
    const opcoes = estados.map((e) => `<option value="${e}"${e === c.estado ? ' selected' : ''}>${esc(rotuloEstado({ ...c, estado: e, quem: null }) || 'Estágio')}</option>`).join('');
    const comQE = c.quando != null || c.entao != null;
    const msgs = (c.mensagens || []).map((m, i) => `
      <div class="g-msg" data-i="${i}">
        <div class="g-msg-cab"><b>${esc(m.rotulo || 'Mensagem')}</b><span class="${enviada(m) ? 'enviada' : ''}">${esc(m.situacao || '')}</span></div>
        <textarea rows="2" data-msg="${i}" aria-label="Texto da mensagem">${esc(m.texto)}</textarea>
        <div class="g-msg-pe">
          <button type="button" class="g-btn" data-tirar="${i}">Tirar</button><button type="button" class="g-btn" data-copiar="${i}">Copiar</button>
          ${enviada(m) ? '' : `<button type="button" class="g-btn envia" data-enviar-msg="${i}">${ICONE_ENVIAR}Enviar pelo WhatsApp</button>`}
        </div>
      </div>`).join('');
    const notaMsg = (c.mensagens || []).some((m) => !enviada(m))
      ? '<p class="g-nota">No Hounder, o texto chega aqui já revisado e o Enviar é a sua aprovação: sai pelo WhatsApp do Farejador, fica gravado na ficha e o cartão fica verde.</p>' : '';
    const tarefas = (c.tarefas || []).map((x) => `<div class="g-tarefa"><span>${esc(x.titulo)}</span><small>${esc(x.quem || '')}${x.prazo ? ` · prazo ${esc(x.prazo)}` : ''}${x.atrasada ? ' · <b>atrasada</b>' : ''}</small></div>`).join('');
    const med = c.medida
      ? `<div class="g-sec"><h3>Número</h3><div class="g-medida${semValor(c.medida.val) ? ' falta' : ''}"><span>${esc(c.medida.rot)}</span><b>${semValor(c.medida.val) ? 'Não medido' : esc(c.medida.val)}</b></div>${c.medida.de ? `<p class="g-fonte">Vem de: ${esc(c.medida.de)}</p>` : ''}</div>` : '';
    const links = (c.links || []).length
      ? `<div class="g-sec"><h3>Links</h3><div class="g-links">${c.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.rot)}<span aria-hidden="true">↗</span></a>`).join('')}</div></div>` : '';
    const posts = Array.isArray(c.posts)
      ? `<div class="g-sec"><h3>Posts</h3><p class="g-nota">Clique num post pra ver o cartão mudar de cor. No Hounder, quem muda é a tela Instagram, e o clique abre o post.</p>
          <div class="g-posts">${c.posts.map((p, i) => `<button type="button" class="g-post" data-post="${i}"><i class="${esc(p.e)}"></i><span>${esc(p.t)}</span><small>${esc(SITU_POST[p.e] || p.e)}</small></button>`).join('')}</div>
          <button type="button" class="g-btn linha" data-novo-post>Pôr mais um post</button></div>` : '';
    gaveta.innerHTML = `
      <div class="g-cab"><span class="c-tipo">${t.icone}${esc(t.nome)}</span><button type="button" class="g-fechar" aria-label="Fechar">×</button></div>
      <div class="g-corpo">
        <div>
          <textarea class="g-titulo" rows="1" data-campo="titulo" aria-label="Título do cartão">${esc(c.titulo)}</textarea>
          ${comQE
            ? `<div class="g-qe"><label for="g-quando">Quando</label><textarea id="g-quando" rows="1" data-campo="quando" placeholder="O que acontece">${esc(c.quando || '')}</textarea>
               <label for="g-entao">Então</label><textarea id="g-entao" rows="1" data-campo="entao" placeholder="O que o Hounder faz">${esc(c.entao || '')}</textarea></div>`
            : `<textarea class="g-linha" rows="1" data-campo="linha" aria-label="Linha de resumo" placeholder="Uma linha que explica o cartão">${esc(c.linha || '')}</textarea>`}
        </div>
        <div class="g-par">
          ${c.tipo === 'fase' ? '' : `<div class="g-campo"><label for="g-estado">Estado</label><select id="g-estado" data-campo="estado">${opcoes}</select></div>`}
          <div class="g-campo"><label for="g-num">${c.tipo === 'fase' ? 'Quantos' : 'Número'}</label><input id="g-num" data-campo="num" value="${esc(c.num || '')}" placeholder="R$, %, 13 de 22"></div>
          ${c.tipo === 'fase' ? '' : `<div class="g-campo"><label for="g-data">Data</label><input id="g-data" data-campo="data" value="${esc(c.data || '')}" placeholder="dd/mm"></div>`}
        </div>
        ${med}${posts}
        <div class="g-sec"><h3>O que é</h3><textarea class="g-detalhe" rows="2" data-campo="detalhe" aria-label="O que é" placeholder="Escreva o que acontece aqui">${esc(c.detalhe || '')}</textarea></div>
        <div class="g-sec"><h3>Mensagens</h3>${notaMsg}${msgs}<button type="button" class="g-btn linha" data-nova-msg>Pôr uma mensagem neste cartão</button></div>
        ${links}
        ${tarefas ? `<div class="g-sec"><h3>Tarefas no Hounder</h3><p class="g-nota">No Hounder, o cartão muda de cor sozinho quando a tarefa muda.</p><div>${tarefas}</div></div>` : ''}
        ${c.fonte ? `<div class="g-sec"><h3>De onde veio</h3><p class="g-fonte">${esc(c.fonte)}</p></div>` : ''}
        <div class="g-apagar" data-apagar><button type="button" class="g-btn perigo" data-apagar-1>Apagar este cartão</button></div>
      </div>`;
    gaveta.hidden = false;
    gaveta.scrollTop = 0;
    $$('textarea', gaveta).forEach(ajustar);
    if (focoNoTitulo && !matchMedia('(pointer: coarse)').matches) { const ti = $('.g-titulo', gaveta); ti.focus(); ti.select(); }
  }
  // O "Enviar" do cartão abre a mensagem: o envio é sempre um segundo clique, em cima do texto exato.
  function irParaEnvio() {
    const b = $('.g-btn.envia', gaveta);
    if (!b) return;
    b.scrollIntoView({ block: 'center' });
    b.classList.add('pisca');
    setTimeout(() => b.classList.remove('pisca'), 1800);
  }
  gaveta.addEventListener('input', (e) => {
    const c = cartao(aberto);
    if (!c) return;
    const el = e.target;
    if (el.tagName === 'TEXTAREA') ajustar(el);
    if (el.dataset.msg != null) { c.mensagens[+el.dataset.msg].texto = el.value; refrescarNo(c); salvar(); return; }
    const campo = el.dataset.campo;
    if (!campo) return;
    c[campo] = el.value;
    if (campo === 'estado') { if (c.estado !== 'espera') delete c.quem; if (c.estado !== 'voce') delete c.atraso; }
    refrescarNo(c);
    if (campo === 'estado') { pintarLinhas(); desenharContagens(); }
    salvar();
  });
  gaveta.addEventListener('click', async (e) => {
    const c = cartao(aberto);
    const b = e.target.closest('button');
    if (!b || !c) return;
    if (b.classList.contains('g-fechar')) return fecharGaveta();
    if (b.dataset.copiar != null) {
      const txt = c.mensagens[+b.dataset.copiar].texto;
      try { await navigator.clipboard.writeText(txt); } catch { const ta = $(`textarea[data-msg="${b.dataset.copiar}"]`, gaveta); ta.select(); document.execCommand('copy'); }
      b.textContent = 'Copiado'; setTimeout(() => { b.textContent = 'Copiar'; }, 1400);
      return;
    }
    if (b.dataset.enviarMsg != null) {
      avisar('No protótipo nada sai. No Hounder, este botão manda o texto exato pelo WhatsApp do Farejador, grava na ficha e o cartão fica verde.');
      return;
    }
    if (b.dataset.post != null) {
      const p = c.posts[+b.dataset.post];
      p.e = ORDEM_POST[(ORDEM_POST.indexOf(p.e) + 1) % ORDEM_POST.length];
      refrescarNo(c); salvar();
      const st = gaveta.scrollTop; abrirGaveta(c.id); gaveta.scrollTop = st;
      $(`[data-post="${b.dataset.post}"]`, gaveta)?.focus();
      return;
    }
    if (b.dataset.novoPost != null) {
      c.posts.push({ t: `Post ${c.posts.length + 1}`, e: 'falta' });
      refrescarNo(c); salvar();
      const st = gaveta.scrollTop; abrirGaveta(c.id); gaveta.scrollTop = st;
      return;
    }
    if (b.dataset.tirar != null) { c.mensagens.splice(+b.dataset.tirar, 1); refrescarNo(c); salvar(); return abrirGaveta(c.id); }
    if (b.dataset.novaMsg != null) {
      (c.mensagens ||= []).push({ rotulo: 'Mensagem', situacao: 'Rascunho', texto: '' });
      refrescarNo(c); salvar(); abrirGaveta(c.id);
      const tas = $$('textarea[data-msg]', gaveta); tas[tas.length - 1]?.focus();
      return;
    }
    if (b.dataset.apagar1 != null) {
      $('[data-apagar]', gaveta).innerHTML = '<span>Apagar mesmo?</span><button type="button" class="g-btn perigo" data-apagar-2>Sim, apagar</button><button type="button" class="g-btn" data-apagar-0>Não</button>';
      return;
    }
    if (b.dataset.apagar0 != null) { $('[data-apagar]', gaveta).innerHTML = '<button type="button" class="g-btn perigo" data-apagar-1>Apagar este cartão</button>'; return; }
    if (b.dataset.apagar2 != null) editor.removeNodeId(`node-${paraDf.get(c.id)}`);
  });

  /* ------------------------------ canvas: eventos ------------------------------ */
  function ligarEditor() {
    editor = new Drawflow(canvas);
    editor.reroute = false;
    editor.zoom_min = 0.25; editor.zoom_max = 1.4; editor.zoom_value = 0.1;
    editor.start();

    editor.on('nodeMoved', (id) => {
      const c = cartao(paraCartao.get(String(id)));
      const n = editor.getNodeFromId(id);
      if (c && n) { c.x = Math.round(n.pos_x); c.y = Math.round(n.pos_y); salvar(); }
    });
    editor.on('connectionCreated', ({ output_id, input_id }) => {
      if (carregando) return;
      const a = paraCartao.get(String(output_id)), b = paraCartao.get(String(input_id));
      if (!a || !b || funil.ligacoes.some(([x, y]) => x === a && y === b)) return;
      funil.ligacoes.push([a, b]);
      pintarLinhas(); salvar();
    });
    editor.on('connectionRemoved', ({ output_id, input_id }) => {
      if (carregando) return;
      const a = paraCartao.get(String(output_id)), b = paraCartao.get(String(input_id));
      funil.ligacoes = funil.ligacoes.filter(([x, y]) => !(x === a && y === b));
      $('#acao-linha').hidden = true;
      salvar();
    });
    editor.on('nodeRemoved', (id) => {
      if (carregando) return;
      const cid = paraCartao.get(String(id));
      funil.cartoes = funil.cartoes.filter((c) => c.id !== cid);
      funil.ligacoes = funil.ligacoes.filter(([x, y]) => x !== cid && y !== cid);
      paraCartao.delete(String(id)); paraDf.delete(cid);
      if (aberto === cid) fecharGaveta();
      desenharContagens(); salvar();
    });
    editor.on('zoom', aoZoom);
    editor.on('connectionSelected', () => { $('#acao-linha').hidden = false; });
    editor.on('connectionUnselected', () => { $('#acao-linha').hidden = true; });

    // Clique abre o cartão; arrasto só move. A diferença é quanto o dedo andou.
    let ini = null;
    canvas.addEventListener('pointerdown', (e) => { ini = { x: e.clientX, y: e.clientY, alvo: e.target }; }, true);
    canvas.addEventListener('pointerup', (e) => {
      if (!ini) return;
      const andou = Math.hypot(e.clientX - ini.x, e.clientY - ini.y);
      const alvo = ini.alvo; ini = null;
      if (andou > 6 || !(alvo instanceof Element)) return;
      if (alvo.closest('.input, .output, .drawflow-delete')) return;
      const no = alvo.closest('.drawflow-node');
      if (no) {
        abrirGaveta(paraCartao.get(no.id.replace('node-', '')));
        if (alvo.closest('[data-enviar]')) irParaEnvio();
      } else if (!alvo.closest('.main-path')) fecharGaveta();
    }, true);
    canvas.addEventListener('keydown', (e) => {
      const no = e.target instanceof Element ? e.target.closest('.drawflow-node') : null;
      if (no && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); abrirGaveta(paraCartao.get(no.id.replace('node-', ''))); }
    });
    // Roda do mouse anda pelo mapa; Ctrl + roda aproxima (é o do Drawflow).
    canvas.addEventListener('wheel', (e) => {
      if (e.ctrlKey) return;
      e.preventDefault();
      aplicarCamera(editor.zoom, editor.canvas_x - e.deltaX, editor.canvas_y - e.deltaY);
    }, { passive: false });
  }

  /* ------------------------------ controles ------------------------------ */
  function ligarControles() {
    $('#foto').textContent = window.FOTO;
    $('#contas').addEventListener('click', (e) => {
      const b = e.target.closest('button[data-funil]');
      if (b && b.dataset.funil !== funil.id) montar(b.dataset.funil);
    });

    $$('.ferramentas button').forEach((b) => { b.insertAdjacentHTML('afterbegin', TIPOS[b.dataset.novo].icone); });
    $('.ferramentas').addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      const tipo = b.dataset.novo, t = TIPOS[tipo], p = noCentro();
      const c = { id: `n${Date.now().toString(36)}`, tipo, estado: t.padrao, titulo: t.novo, linha: '', x: Math.round(p.x - 124), y: Math.round(p.y - 70) };
      if (tipo === 'auto') { delete c.linha; c.quando = ''; c.entao = ''; }
      if (tipo === 'conteudo') c.posts = [1, 2, 3, 4].map((n) => ({ t: `Post ${n}`, e: 'falta' }));
      funil.cartoes.push(c);
      porNoCanvas(c);
      desenharContagens(); salvar();
      abrirGaveta(c.id, true);
    });

    $('.visao').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) mostrarVisao(b.dataset.visao); });
    $('#numeros').addEventListener('click', (e) => { if (e.target.closest('[data-ir-mapa]')) mostrarVisao('mapa'); });

    $('#z-mais').addEventListener('click', () => editor.zoom_in());
    $('#z-menos').addEventListener('click', () => editor.zoom_out());
    $('#z-tudo').addEventListener('click', verTudo);
    const rest = $('#restaurar');
    let tRest = null;
    rest.addEventListener('click', () => {
      if (!rest.classList.contains('certeza')) {
        rest.classList.add('certeza'); rest.textContent = 'Restaurar o original?';
        tRest = setTimeout(() => { rest.classList.remove('certeza'); rest.textContent = 'Restaurar'; }, 3500);
        return;
      }
      clearTimeout(tRest); clearTimeout(tSalvar);
      rest.classList.remove('certeza'); rest.textContent = 'Restaurar';
      delete guardado[funil.id];
      try { localStorage.setItem(CHAVE, JSON.stringify(guardado)); } catch { /* sem armazenamento */ }
      montar(funil.id);
    });
    $('#apagar-linha').addEventListener('click', () => editor.removeConnection());

    let viuDica = false;
    try { viuDica = localStorage.getItem(`${CHAVE}-dica`) === '1'; } catch { /* sem armazenamento */ }
    $('#dica').hidden = viuDica;
    $('#dica-ok').addEventListener('click', () => { $('#dica').hidden = true; verTudo(); try { localStorage.setItem(`${CHAVE}-dica`, '1'); } catch { /* sem armazenamento */ } });

    $$('.aba').forEach((a) => a.addEventListener('click', () => {
      $$('.aba').forEach((x) => x.setAttribute('aria-pressed', String(x === a)));
      $('#vista-funis').hidden = a.dataset.aba !== 'funis';
      $('#vista-automacoes').hidden = a.dataset.aba !== 'automacoes';
    }));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && aberto) fecharGaveta(); });
    let tRes = null;
    addEventListener('resize', () => { clearTimeout(tRes); tRes = setTimeout(() => { if (!$('#vista-funis').hidden && visao === 'mapa') verTudo(); }, 200); });
  }

  /* ------------------------------ aba Automações ------------------------------ */
  function desenharAutomacoes() {
    const A = window.AUTOMACOES;
    const chip = (i) => {
      const nome = { ligada: 'Ligada', desligada: 'Desligada', restrita: 'Só com etiqueta' }[i.estado] || i.estado;
      return `<span class="chip ${i.estado}"><i></i>${nome}</span>${i.desde ? `<span class="auto-desde">desde ${esc(i.desde)}</span>` : ''}`;
    };
    $('#auto').innerHTML = `
      <div class="auto-intro">
        <h1>O que roda sozinho na Horus</h1>
        <p>Estado lido no código do Farejador e no banco em ${esc(window.FOTO)}. Onde a última vez aparece como "não fica gravada", o Farejador ainda não guarda esse dado. Isso e o botão de ligar e desligar entram na versão do Hounder.</p>
        <p>No mapa de cada cliente, a automação aparece como cartão no passo em que ela dispara, escrita como frase: quando acontece isso, o Hounder faz aquilo. Esta aba é a lista de todas.</p>
      </div>
      <div class="auto-topo">${A.topo.map((t) => `<div><small>${esc(t.rotulo)}</small><b><i class="${t.ok === true ? 'ok' : t.ok === false ? 'nao' : ''}"></i>${esc(t.valor)}</b></div>`).join('')}</div>
      ${A.grupos.map((g) => `
        <section class="auto-grupo">
          <h2>${esc(g.nome)}</h2>
          <div class="auto-lista">${g.itens.map((i) => `
            <article class="auto-item${i.estado === 'desligada' ? ' off' : ''}">
              <div>${chip(i)}</div>
              <div><h3>${esc(i.nome)}</h3><p>${esc(i.faz)}</p></div>
              <dl><dt>Quando roda</dt><dd>${esc(i.quando)}</dd><dt style="margin-top:8px">Usa o Claude</dt><dd>${esc(i.claude)}</dd></dl>
              <dl><dt>Última vez</dt><dd class="${i.ultima ? '' : 'fraco'}">${esc(i.ultima || 'Não fica gravada')}</dd></dl>
            </article>`).join('')}
          </div>
        </section>`).join('')}`;
  }

  migrar();
  ligarEditor();
  ligarControles();
  desenharAutomacoes();
  montar(window.FUNIS[0].id);
  mostrarVisao(visao);
})();
