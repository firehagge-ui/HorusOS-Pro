/* =============================================================================
   HOUNDER — casca do app: login, barra lateral, rotas, paleta (Ctrl+K),
   notificações e status do Farejador
   ============================================================================= */
import { sb, estado, carregarBase, ligarTempoReal, desligarTempoReal, ouvir, farejadorOnline, esperaAprovacao, agenteChama } from './sb.js';
import { $, $$, el, esc, toast, menu, debounce, iniciais, relativo, erroAmigavel, botaoCarregando, fecharSobreposicoes } from './ui.js';
import { pareceAutoResposta } from './revisor.js';
import { icone, sparkClaude, logoHound } from './icones.js';

const ROTAS = {
  inicio: { titulo: 'Início', icone: 'inicio', mod: () => import('./telas/inicio.js') },
  tarefas: { titulo: 'Tarefas', icone: 'checkc', mod: () => import('./telas/tarefas.js') },
  encontrar: { titulo: 'Encontrar clientes', icone: 'radar', mod: () => import('./telas/encontrar.js') },
  mercado: { titulo: 'Mercado', icone: 'mercado', mod: () => import('./telas/mercado.js') },
  esteira: { titulo: 'Leads', icone: 'esteira', mod: () => import('./telas/esteira.js') },
  agentes: { titulo: 'Mesa de agentes', icone: 'robo', mod: () => import('./telas/agentes.js') },
  caixa: { titulo: 'WhatsApp', icone: 'whatsapp', mod: () => import('./telas/caixa.js') },
  conversas: { titulo: 'Conversas', icone: 'whatsapp', mod: () => import('./telas/conversas.js') },
  disparos: { titulo: 'Disparos', icone: 'enviar', mod: () => import('./telas/disparos.js') },
  agenda: { titulo: 'Agenda', icone: 'agenda', mod: () => import('./telas/agenda.js') },
  clientes: { titulo: 'Clientes', icone: 'clientes', mod: () => import('./telas/clientes.js') },
  instagram: { titulo: 'Instagram', icone: 'instagram', mod: () => import('./telas/instagram.js') },
  relatorios: { titulo: 'Relatórios', icone: 'relatorio', mod: () => import('./telas/relatorios.js') },
  funis: { titulo: 'Funis', icone: 'quadros', mod: () => import('./telas/funis.js') },
  automacoes: { titulo: 'Automações', icone: 'raio', mod: () => import('./telas/automacoes.js') },
  painel: { titulo: 'Painel do cliente', icone: 'tendencia', mod: () => import('./telas/painel.js') },
  claude: { titulo: 'Claude', icone: 'comentario', mod: () => import('./telas/claude.js') },
  ajustes: { titulo: 'Ajustes', icone: 'ajustes', mod: () => import('./telas/ajustes.js') },
  empresa: { titulo: 'Empresa', icone: 'predio', mod: () => import('./telas/esteira.js') },
};
/* Menu em três grupos, na ordem do dia (13/11/2026, pedido do Marcelo: "a gente tá cheio de aba, cheio de coisa").
   Telas que fazem o mesmo trabalho dividem um lugar do menu e viram abas no alto (LUGARES[].abas). As rotas antigas
   continuam valendo (#/mercado, #/agentes?lead=, #/tarefas): notificação, tarefa e link antigo não quebram. */
const LUGARES = {
  inicio: { rotulo: 'Início', icone: 'inicio', href: 'inicio', conta: [] },
  agenda: { rotulo: 'Agenda', icone: 'agenda', href: 'agenda', conta: ['agenda'] },
  // Tarefas de volta ao menu, com item próprio (15/11/2026, Marcelo: "Retome a aba de tarefas"); desde 13/11 era só uma aba dentro da Agenda
  tarefas: { rotulo: 'Tarefas', icone: 'checkc', href: 'tarefas', conta: ['tarefas'] },
  buscar: { rotulo: 'Buscar', icone: 'radar', href: 'encontrar', conta: [], abas: [['encontrar', 'Negócios', 'radar'], ['mercado', 'Pesquisa de mercado', 'mercado']] },
  esteira: { rotulo: 'Leads', icone: 'esteira', href: 'esteira', conta: ['esteira'], rotas: ['esteira', 'empresa'] },
  /* WhatsApp (15/11/2026, "juntar os disparos com aba whatsapp e mesa de agentes, num lugar só"): a Caixa decide tudo,
     lead por lead; a Fila (antigo Disparos) e a Mesa ficam como abas pra lote, histórico, diário e escritório.
     #/conversas virou #/caixa (o navegar redireciona, então notificação e link antigo não quebram). */
  /* Aba única desde 16/11/2026 (Marcelo: "Quero que disparos e as mensagens fiquem em uma aba só"): a Caixa mostra quem
     vai receber mensagem em destaque e o material do lead do lado. A Fila (lote e histórico) e a Mesa continuam nas rotas
     #/disparos e #/agentes, com botão no topo da Caixa. */
  whatsapp: { rotulo: 'WhatsApp', icone: 'whatsapp', href: 'caixa', conta: ['caixa'], rotas: ['caixa', 'disparos', 'agentes', 'conversas'] },
  /* Painel do cliente (16/11/2026, Marcelo: "Eu gostaria que a gente fizesse para a Débora"): os números do negócio de
     cada cliente (o contador do site, o Google, o Instagram e o que ele conta), separados do Mapa. */
  clientes: { rotulo: 'Clientes', icone: 'clientes', href: 'clientes', conta: [], abas: [['clientes', 'Clientes', 'clientes'], ['painel', 'Painel', 'tendencia']] },
  /* Funis (16/11/2026, decisão 1 do PLANO-FUNIS.md: um lugar com duas abas, no grupo Clientes): os mapas de cartões de
     cada cliente e da Horus, e a lista do que roda sozinho com o estado ao vivo. */
  funis: { rotulo: 'Funis', icone: 'quadros', href: 'funis', conta: [], abas: [['funis', 'Mapas', 'quadros'], ['automacoes', 'Automações', 'raio']] },
  instagram: { rotulo: 'Instagram', icone: 'instagram', href: 'instagram', conta: [] },
  relatorios: { rotulo: 'Relatórios', icone: 'relatorio', href: 'relatorios', conta: [] },
};
const GRUPOS = [
  { titulo: 'Meu dia', itens: ['inicio', 'whatsapp', 'tarefas', 'agenda'] },
  { titulo: 'Prospectar', itens: ['buscar', 'esteira'] },
  { titulo: 'Clientes', itens: ['clientes', 'funis', 'instagram', 'relatorios'] },
];
/** Em que lugar do menu cada rota mora (Claude e Ajustes ficam fora dos grupos). */
const LUGAR_DA_ROTA = Object.fromEntries(Object.entries(LUGARES)
  .flatMap(([id, l]) => (l.rotas || (l.abas || []).map((a) => a[0]).concat(l.href)).map((r) => [r, id])));

const contadores = { conversas: 0, agenda: 0, esteira: 0, tarefas: 0, agentes: 0, disparos: 0, caixa: 0 };
/* WhatsApp conta LEADS na sua vez, cada um uma vez: mensagem pra aprovar (Fila), agente chamando (Mesa) e lead que
   falou por último. Com a Caixa aberta, vale o número exato dela (ids no evento hounder:contador). */
let idsAprovar = new Set(), idsMesa = new Set(), idsConversa = new Set(), idsCaixa = null;
function somarEnvios() { contadores.caixa = rotaAtual === 'caixa' && idsCaixa ? idsCaixa.size : new Set([...idsAprovar, ...idsMesa, ...idsConversa]).size; }
let limparTela = null;
let rotaAtual = null;
let fecharPaleta = null;

/* =============================== Login =============================== */
function telaLogin(mensagem = '') {
  document.title = 'Entrar · Hounder';
  document.body.innerHTML = '';
  const t = el(`<main class="login">
    <div class="login-card">
      <div class="login-marca">${logoHound(52)}<div><h1>Hounder</h1><p>O painel de controle da Hórus</p></div></div>
      <form class="login-form" novalidate>
        <div class="campo"><label for="lg-email">E-mail</label><input class="inp" id="lg-email" type="email" autocomplete="username" required placeholder="voce@exemplo.com"></div>
        <div class="campo"><label for="lg-senha">Senha</label><input class="inp" id="lg-senha" type="password" autocomplete="current-password" required placeholder="Sua senha"></div>
        <div class="login-erro" role="alert">${esc(mensagem)}</div>
        <button class="btn prim lg bloco" type="submit">${icone('setad')}Entrar</button>
        <button class="btn fantasma sm bloco" type="button" data-esqueci>Esqueci a senha</button>
      </form>
      <p class="login-rodape">Acesso restrito aos operadores da Hórus.</p>
    </div>
  </main>`);
  document.body.appendChild(t);
  const form = $('form', t), erro = $('.login-erro', t);
  $('#lg-email', t).focus();
  form.onsubmit = async (e) => {
    e.preventDefault();
    const email = $('#lg-email', t).value.trim(), senha = $('#lg-senha', t).value;
    if (!email || !senha) { erro.textContent = 'Preencha e-mail e senha.'; return; }
    const btn = $('button[type=submit]', t);
    botaoCarregando(btn, true, 'Entrando…'); erro.textContent = '';
    const { error } = await sb.auth.signInWithPassword({ email, password: senha });
    botaoCarregando(btn, false);
    if (error) erro.textContent = /invalid/i.test(error.message) ? 'E-mail ou senha incorretos.' : erroAmigavel(error);
  };
  $('[data-esqueci]', t).onclick = async () => {
    const email = $('#lg-email', t).value.trim();
    if (!email) { erro.textContent = 'Digite seu e-mail acima e clique de novo.'; return; }
    const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname });
    erro.textContent = error ? erroAmigavel(error) : 'Se o e-mail estiver cadastrado, o link de troca de senha chega em instantes.';
  };
}

function telaSemAcesso() {
  document.body.innerHTML = '';
  document.body.appendChild(el(`<main class="login"><div class="login-card">
    <div class="login-marca">${logoHound(52)}<div><h1>Sem acesso</h1><p>Esta conta não é operadora do Hounder.</p></div></div>
    <p class="muted">Peça ao dono do painel para adicionar seu e-mail em Ajustes → Operadores.</p>
    <button class="btn bloco mt-16" data-sair>${icone('sair')}Sair</button></div></main>`));
  $('[data-sair]').onclick = () => sb.auth.signOut();
}

function telaCarregando() {
  document.body.innerHTML = `<main class="login"><div class="carregando-app">${logoHound(64)}<div class="digitando"><i></i><i></i><i></i></div><span>Farejando seus dados…</span></div></main>`;
}

/** Tenta de novo antes de desistir: rede instável e banco acordando são comuns. */
async function tentar(fn, vezes = 3) {
  let ultimo;
  for (let i = 0; i < vezes; i++) {
    try { return await fn(); } catch (e) { ultimo = e; await new Promise((r) => setTimeout(r, 400 * (i + 1) ** 2)); }
  }
  throw ultimo;
}

function telaErroCarga(e) {
  document.body.innerHTML = '';
  document.body.appendChild(el(`<main class="login"><div class="login-card">
    <div class="login-marca">${logoHound(52)}<div><h1>Não carregou</h1><p>Você está logado, mas os dados não vieram.</p></div></div>
    <p class="muted">${esc(erroAmigavel(e))}</p>
    <div class="row mt-16"><button class="btn prim grow" data-tentar>${icone('atualizar')}Tentar de novo</button><button class="btn" data-sair>${icone('sair')}Sair</button></div></div></main>`));
  $('[data-tentar]').onclick = () => location.reload();
  $('[data-sair]').onclick = () => sb.auth.signOut();
}

/* =============================== Casca =============================== */
function montarCasca() {
  document.body.innerHTML = '';
  const app = el(`<div class="app">
    <aside class="side" id="side">
      <a class="marca" href="#/inicio" aria-label="Hounder, início"><span class="logo">${logoHound(30)}</span><span class="marca-txt"><b>HOUNDER</b><span>Hórus CRM</span></span></a>
      <div class="side-scroll">
        <nav class="nav" id="nav"></nav>
        <a class="nav-claude" href="#/claude" data-rota="claude"><span class="cl">${sparkClaude(20)}</span><span class="grow">Falar com o Claude<small id="claude-sub">pela sua assinatura</small></span></a>
      </div>
      <div class="side-foot">
        <a class="farejador-mini" href="#/ajustes" id="farejador-mini"></a>
        <div class="usuario">
          <span class="avatar">${esc(iniciais(estado.eu?.nome))}</span>
          <span class="grow"><b>${esc(estado.eu?.nome || '')}</b><span>${estado.eu?.papel === 'dono' ? 'Dono' : 'Operador'} · Hórus</span></span>
          <a class="btn icone sm fantasma" href="#/ajustes" aria-label="Ajustes">${icone('ajustes')}</a>
          <button class="btn icone sm fantasma" data-sair aria-label="Sair">${icone('sair')}</button>
        </div>
      </div>
    </aside>
    <div class="main">
      <header class="topo">
        <button class="btn icone menu-mob" data-menu aria-label="Abrir menu">${icone('menu')}</button>
        <button class="busca-global" data-paleta>${icone('busca')}<span>Buscar empresa, tela ou ação…</span><kbd>Ctrl K</kbd></button>
        <div class="right row gap-6">
          <span class="tempo-real" id="tempo-real" title="Tempo real"><span class="ponto"></span></span>
          <button class="btn icone central-btn" data-central aria-label="Tarefas em andamento">${icone('ampulheta')}<span class="central-n hide"></span></button>
          <button class="btn icone" data-notif aria-label="Notificações">${icone('sino')}<span class="notif-bolha hide" id="notif-bolha"></span></button>
          <button class="btn prim" data-novo>${icone('mais')}<span class="rotulo-novo">Novo</span></button>
        </div>
      </header>
      <nav class="abas sub-telas hide" id="sub-telas" aria-label="Telas desta parte"></nav>
      <main class="vista" id="vista" tabindex="-1"></main>
    </div>
    <nav class="barra-mob" id="barra-mob" aria-label="Atalhos"></nav>
  </div>`);
  document.body.appendChild(app);
  desenharNav();
  desenharFarejador();

  $('[data-sair]').onclick = async () => { desligarTempoReal(); await sb.auth.signOut(); };
  $$('[data-menu]').forEach((b) => (b.onclick = () => alternarMenu()));
  $('[data-paleta]').onclick = abrirPaleta;
  $('[data-notif]').onclick = (e) => abrirNotificacoes(e.currentTarget);
  import('./central.js').then(({ ligarCentral }) => ligarCentral($('[data-central]')));
  $('[data-novo]').onclick = (e) => menu(e.currentTarget, [
    { icone: 'usuariomais', rotulo: 'Novo lead', fn: async () => (await import('./acoes.js')).novoLead() },
    { icone: 'checkc', rotulo: 'Nova tarefa', fn: async () => (await import('./telas/tarefas.js')).editarTarefa() },
    { icone: 'agenda', rotulo: 'Agendar compromisso', fn: async () => (await import('./acoes.js')).agendar() },
    { icone: 'planilha', rotulo: 'Enviar planilha', fn: () => { location.hash = '#/encontrar?planilha=1'; } },
    { icone: 'radar', rotulo: 'Buscar negócios', fn: () => { location.hash = '#/encontrar'; } },
    { icone: 'mercado', rotulo: 'Nova pesquisa de mercado', fn: () => { location.hash = '#/mercado?nova=1'; } },
    '-',
    { icone: 'comentario', rotulo: 'Perguntar ao Claude', fn: () => { location.hash = '#/claude'; } },
  ]);
  // Menu do celular: o toque fora fecha e NÃO aciona o que está atrás (a camada come o clique).
  document.addEventListener('click', (e) => {
    const side = $('#side');
    if (side?.classList.contains('aberta') && !side.contains(e.target) && !e.target.closest('[data-menu]')) {
      e.preventDefault(); e.stopPropagation(); alternarMenu(false);
    }
  }, true);
}

/** Abre e fecha o menu do celular (com camada que impede clique no conteúdo atrás). */
function alternarMenu(abrir) {
  const side = $('#side');
  if (!side) return;
  const novo = abrir === undefined ? !side.classList.contains('aberta') : abrir;
  side.classList.toggle('aberta', novo);
  document.body.classList.toggle('menu-aberto', novo);
}

function contaDe(id) { return LUGARES[id].conta.reduce((a, c) => a + (contadores[c] || 0), 0); }

function desenharNav() {
  const nav = $('#nav'); if (!nav) return;
  // Sem os títulos dos grupos (15/11/2026, Marcelo: "Tire esses títulos da aba lateral"): uma linha fina separa os grupos
  nav.innerHTML = GRUPOS.map((g, i) => `${i ? '<div class="nav-sep" aria-hidden="true"></div>' : ''}${g.itens.map((id) => {
    const l = LUGARES[id];
    const n = contaDe(id);
    const badge = n ? `<span class="badge ${id === 'whatsapp' ? 'verde' : id === 'esteira' || id === 'agenda' ? '' : 'acc'}">${n > 99 ? '99+' : n}</span>` : '';
    return `<a href="#/${l.href}" data-lugar="${id}">${icone(l.icone)}<span>${l.rotulo}</span>${badge}</a>`;
  }).join('')}`).join('');
  // Barra de baixo do celular (11/11/2026; reorganizada em 13/11): o que se usa no dia, a um toque
  const barra = $('#barra-mob');
  if (barra) {
    barra.innerHTML = ['inicio', 'whatsapp', 'agenda', 'esteira'].map((id) => {
      const l = LUGARES[id], n = contaDe(id);
      return `<a href="#/${l.href}" data-lugar="${id}"><span class="bm-ic">${icone(l.icone)}${n ? `<i class="bm-n${id === 'whatsapp' ? ' verde' : ''}">${n > 99 ? '99+' : n}</i>` : ''}</span><span>${l.rotulo}</span></a>`;
    }).join('') + `<button type="button" data-menu aria-label="Abrir menu"><span class="bm-ic">${icone('menu')}</span><span>Menu</span></button>`;
    $('[data-menu]', barra).onclick = () => alternarMenu();
  }
  marcarAtivo();
}

function marcarAtivo() {
  const lugar = LUGAR_DA_ROTA[rotaAtual];
  $$('[data-lugar]').forEach((a) => a.classList.toggle('ativo', a.dataset.lugar === lugar));
  $$('.nav-claude[data-rota]').forEach((a) => a.classList.toggle('ativo', a.dataset.rota === rotaAtual));
  // Abas no alto quando o lugar junta mais de uma tela
  const sub = $('#sub-telas'); if (!sub) return;
  const abas = LUGARES[lugar]?.abas;
  sub.classList.toggle('hide', !abas);
  sub.innerHTML = abas ? abas.map(([r, rot, ic]) => {
    const n = contadores[r] || 0;
    const on = r === rotaAtual;
    return `<a href="#/${r}" class="${on ? 'on' : ''}"${on ? ' aria-current="page"' : ''}>${icone(ic)}${rot}${n ? `<span class="badge ${r === 'agentes' ? 'acc' : ''}">${n > 99 ? '99+' : n}</span>` : ''}</a>`;
  }).join('') : '';
}

function desenharFarejador() {
  const box = $('#farejador-mini'); if (!box) return;
  const f = estado.farejador;
  const online = farejadorOnline();
  const wa = f?.whatsapp_status || 'desligado';
  const waTxt = { conectado: 'WhatsApp conectado', qr: 'WhatsApp aguardando QR', conectando: 'WhatsApp conectando', desconectado: 'WhatsApp desconectado', desligado: 'WhatsApp desligado', erro: 'WhatsApp com erro' }[wa] || wa;
  box.innerHTML = `<span class="ponto ${online ? 'on pulsa' : 'off'}"></span><span class="grow"><b>Farejador ${online ? 'online' : 'offline'}</b><br>${online ? esc(waTxt) : 'Claude e WhatsApp em espera'}</span>${icone('chevd')}`;
  const sub = $('#claude-sub');
  if (sub) sub.textContent = online ? 'online · sua assinatura' : 'fila · Farejador offline';
}

async function atualizarContadores() {
  try {
    const hoje = new Date(); hoje.setHours(0, 0, 0, 0);
    const amanha = new Date(hoje); amanha.setDate(amanha.getDate() + 1);
    const hojeBahia = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Bahia' });
    const [conv, ag, at, tf, ags, rasc] = await Promise.all([
      // Só conversa ligada a uma ficha do CRM conta (pedido do Marcelo, 29/09/2026): número solto não é da operação
      sb.from('whatsapp_conversas').select('empresa_id,nao_lidas,ultima_direcao,ultima_em,ultima_mensagem').eq('arquivada', false).eq('silenciada', false).not('empresa_id', 'is', null).or(`nao_lidas.gt.0,ultima_direcao.eq.in`).limit(400),
      sb.from('agenda').select('id', { count: 'exact', head: true }).gte('inicio', hoje.toISOString()).lt('inicio', amanha.toISOString()).eq('status', 'agendado'),
      sb.from('vw_atencao').select('id', { count: 'exact', head: true }),
      // Tarefas atrasadas ou para hoje
      sb.from('tarefas').select('id', { count: 'exact', head: true }).in('status', ['a_fazer', 'fazendo', 'travada']).lte('prazo', hojeBahia),
      // Mesa de agentes (30/09): leads com mensagem pra aprovar ou pedido do agente pra você
      sb.from('agentes').select('empresa_id,fase,precisa_de_voce').eq('status', 'ativo'),
      sb.from('disparos').select('empresa_id,passo,tipo,status,sugerido_para').eq('status', 'rascunho'),
    ]);
    contadores.conversas = (conv.data || []).reduce((a, c) => a + (c.nao_lidas || 0), 0);
    // Lead que falou por último (não a saudação automática) nos últimos 7 dias, ou com mensagem não lida: a vez é sua
    idsConversa = new Set((conv.data || []).filter((c) => c.nao_lidas > 0 || (c.ultima_direcao === 'in' && !pareceAutoResposta(c.ultima_mensagem || '') && Date.now() - new Date(c.ultima_em) < 7 * 864e5)).map((c) => c.empresa_id));
    contadores.agenda = ag.count || 0;
    contadores.esteira = at.count || 0;
    contadores.tarefas = tf.count || 0;
    const comRascunho = new Set((rasc.data || []).map((d) => d.empresa_id));
    // A tela aberta manda o número exato dela (evento hounder:contador); aqui só se conta o que não está aberto
    if (rotaAtual !== 'agentes') { idsMesa = new Set((ags.data || []).filter((a) => agenteChama(a, comRascunho)).map((a) => a.empresa_id)); contadores.agentes = idsMesa.size; }
    if (rotaAtual !== 'disparos') { idsAprovar = new Set((rasc.data || []).filter(esperaAprovacao).map((d) => d.empresa_id)); contadores.disparos = idsAprovar.size; }
    somarEnvios();
    desenharNav();
  } catch (e) { console.warn('[contadores]', e); }
}
const contadoresDepois = debounce(atualizarContadores, 1500);

/* =============================== Rotas =============================== */
export function parseHash() {
  const h = location.hash.replace(/^#\/?/, '') || 'inicio';
  const [caminho, query] = h.split('?');
  const partes = caminho.split('/').filter(Boolean);
  const params = Object.fromEntries(new URLSearchParams(query || ''));
  return { rota: partes[0] || 'inicio', args: partes.slice(1), params };
}

async function navegar() {
  if (!estado.carregado) return;
  const { rota, args, params } = parseHash();
  // A antiga tela Conversas virou a Caixa do WhatsApp (15/11/2026): o link antigo abre a mesma conversa lá
  if (rota === 'conversas') { location.replace(args[0] ? `#/caixa?conv=${args[0]}` : '#/caixa'); return; }
  const def = ROTAS[rota];
  if (!def) { location.hash = '#/inicio'; return; }
  fecharSobreposicoes();
  fecharPaleta?.();
  // Elemento novo a cada tela: as telas ligam `v.addEventListener('click')` e o mesmo #vista era reaproveitado, então
  // cada visita empilhava mais um ouvinte e um clique abria N modais (Tarefas e Agenda, 29/09/2026).
  const antiga = $('#vista');
  const vista = antiga.cloneNode(false);
  antiga.replaceWith(vista);
  if (limparTela) { try { limparTela(); } catch (e) { console.error(e); } limparTela = null; }
  rotaAtual = rota;
  marcarAtivo();
  document.title = `${def.titulo} · Hounder`;
  vista.className = 'vista';
  vista.innerHTML = `<div class="carregando-tela">${icone('radar')}<span>Carregando ${esc(def.titulo.toLowerCase())}…</span></div>`;
  vista.scrollTop = 0;
  alternarMenu(false);
  try {
    const mod = await def.mod();
    if (parseHash().rota !== rota) return; // o usuário já navegou
    const r = await mod.default(vista, { args, params, rota });
    limparTela = typeof r === 'function' ? r : null;
    if (rota === 'empresa' && args[0]) {
      const { abrirFicha } = await import('./ficha.js');
      abrirFicha(args[0], { aoFechar: () => { if (parseHash().rota === 'empresa') history.replaceState(null, '', '#/esteira'); rotaAtual = 'esteira'; marcarAtivo(); } });
    }
  } catch (e) {
    console.error(e);
    vista.innerHTML = `<div class="vazio">${icone('alerta')}<b>Esta tela não abriu</b><span>${esc(erroAmigavel(e))}</span><button class="btn sm" onclick="location.reload()">${icone('atualizar')}Recarregar</button></div>`;
  }
}

/* =============================== Paleta (Ctrl+K) =============================== */
function abrirPaleta() {
  if ($('.paleta')) return;
  const veu = el('<div class="veu on"></div>');
  const p = el(`<div class="paleta" role="dialog" aria-label="Busca rápida">
    <div class="pin">${icone('busca')}<input placeholder="Buscar empresa, tela ou ação…" aria-label="Buscar"><kbd>Esc</kbd></div>
    <div class="pres"></div></div>`);
  document.body.append(veu, p);
  const inp = $('input', p), res = $('.pres', p);
  let itens = [], sel = 0;
  const fechar = () => { veu.remove(); p.remove(); fecharPaleta = null; };
  fecharPaleta = fechar;
  veu.onclick = fechar;
  const acoes = [
    { g: 'Ações', icone: 'usuariomais', rotulo: 'Novo lead', fn: async () => (await import('./acoes.js')).novoLead() },
    { g: 'Ações', icone: 'agenda', rotulo: 'Agendar compromisso', fn: async () => (await import('./acoes.js')).agendar() },
    { g: 'Ações', icone: 'planilha', rotulo: 'Enviar planilha', fn: () => { location.hash = '#/encontrar?planilha=1'; } },
    { g: 'Ações', icone: 'radar', rotulo: 'Buscar negócios', fn: () => { location.hash = '#/encontrar'; } },
    { g: 'Ações', icone: 'mercado', rotulo: 'Nova pesquisa de mercado', fn: () => { location.hash = '#/mercado?nova=1'; } },
    { g: 'Ações', icone: 'comentario', rotulo: 'Perguntar ao Claude', fn: () => { location.hash = '#/claude'; } },
    ...['inicio', 'caixa', 'agenda', 'tarefas', 'encontrar', 'mercado', 'esteira', 'disparos', 'agentes', 'clientes', 'painel', 'instagram', 'relatorios', 'claude', 'ajustes'].map((id) => ({ g: 'Telas', icone: ROTAS[id].icone, rotulo: `Ir para ${ROTAS[id].titulo}`, fn: () => { location.hash = `#/${id}`; } })),
  ];
  const norm = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  function desenhar() {
    const q = norm(inp.value.trim());
    const emps = estado.empresas.filter((e) => !q || norm(`${e.nome} ${e.cidade} ${e.categoria} ${e.instagram || ''} ${e.decisor || ''}`).includes(q))
      .slice(0, q ? 12 : 6)
      .map((e) => ({ g: 'Empresas', icone: 'predio', rotulo: e.nome, sub: [e.categoria, e.cidade].filter(Boolean).join(' · '), fn: async () => (await import('./ficha.js')).abrirFicha(e.id) }));
    const acs = acoes.filter((a) => !q || norm(a.rotulo).includes(q));
    itens = [...emps, ...acs];
    sel = Math.min(sel, Math.max(0, itens.length - 1));
    let g = '';
    res.innerHTML = itens.map((it, i) => {
      const cab = it.g !== g ? `<div class="pg rotulo">${esc((g = it.g))}</div>` : '';
      return `${cab}<div class="po ${i === sel ? 'on' : ''}" data-i="${i}">${icone(it.icone)}<span class="ellipsis">${esc(it.rotulo)}</span>${it.sub ? `<small class="ellipsis">${esc(it.sub)}</small>` : ''}</div>`;
    }).join('') || `<div class="vazio">${icone('busca')}<b>Nada encontrado</b><span>Tente outro nome, cidade ou nicho.</span></div>`;
  }
  inp.oninput = () => { sel = 0; desenhar(); };
  inp.onkeydown = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(itens.length - 1, sel + 1); desenhar(); $('.po.on', res)?.scrollIntoView({ block: 'nearest' }); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(0, sel - 1); desenhar(); $('.po.on', res)?.scrollIntoView({ block: 'nearest' }); }
    else if (e.key === 'Enter') { e.preventDefault(); const it = itens[sel]; if (it) { fechar(); it.fn(); } }
    else if (e.key === 'Escape') { fechar(); }
  };
  res.onclick = (e) => { const po = e.target.closest('.po'); if (!po) return; const it = itens[+po.dataset.i]; fechar(); it?.fn(); };
  desenhar();
  inp.focus();
}

/* =============================== Notificações =============================== */
/* Toda notificação leva ao lugar exato que a originou (01/10: "clico e não vai pra lugar nenhum"): mensagem abre a
   conversa, aprovação abre o lead na Mesa, tarefa abre o que ela mexeu (linkDoJob). Ficam guardadas no navegador,
   então recarregar a página não apaga o histórico. */
const CHAVE_VISTO = 'hd-notif-visto';
const CHAVE_LISTA = 'hd-notificacoes';
const notificacoes = (() => { try { return JSON.parse(localStorage.getItem(CHAVE_LISTA) || '[]').slice(0, 50); } catch { return []; } })();
function guardarNotificacoes() { try { localStorage.setItem(CHAVE_LISTA, JSON.stringify(notificacoes.slice(0, 50))); } catch { /* sem armazenamento: some ao recarregar */ } }
function bolhaNotificacoes() {
  const visto = Number(localStorage.getItem(CHAVE_VISTO) || 0);
  const novas = notificacoes.filter((x) => new Date(x.quando).getTime() > visto).length;
  const b = $('#notif-bolha');
  if (b) { b.textContent = novas > 9 ? '9+' : String(novas); b.classList.toggle('hide', !novas); }
}
function notificar(n) {
  // A mesma coisa duas vezes seguidas (tempo real repetido) não vira duas notificações
  if (n.chave && notificacoes.some((x) => x.chave === n.chave)) return;
  notificacoes.unshift({ ...n, quando: new Date().toISOString() });
  notificacoes.splice(50);
  guardarNotificacoes();
  bolhaNotificacoes();
}
const TIPO_NOTIF = { conversa: 'Mensagem', aprovacao: 'Aprovação', agente: 'Agente', tarefa: 'Tarefa', erro: 'Falhou', lista: 'Lista', lembrete: 'Lembrete' };
function abrirNotificacoes(ancora) {
  localStorage.setItem(CHAVE_VISTO, String(Date.now()));
  $('#notif-bolha')?.classList.add('hide');
  $$('.menu-pop').forEach((m) => m.remove());
  const m = el(`<div class="menu-pop notif-pop"><div class="notif-cab"><b>Notificações</b>${notificacoes.length ? '<button class="btn xs fantasma" data-limpar-notif>Limpar</button>' : ''}</div>
    <div class="notif-lista">${notificacoes.length ? notificacoes.map((n, i) => `<button data-i="${i}" class="${n.link ? 'navega' : ''}">${icone(n.icone || 'info')}<span class="grow">
        <span class="notif-linha"><span class="ellipsis">${esc(n.titulo)}</span>${n.tipo ? `<small class="notif-tipo">${esc(TIPO_NOTIF[n.tipo] || n.tipo)}</small>` : ''}</span>
        <small class="dim">${esc(n.texto || '')}${n.texto ? ' · ' : ''}${relativo(n.quando)}</small></span>${n.link ? icone('chevd') : ''}</button>`).join('')
      : `<div class="vazio" style="padding:18px">${icone('sino')}<span>Nada novo por aqui. Respostas do WhatsApp, mensagens dos agentes pra aprovar e tarefas prontas aparecem aqui, e o clique leva direto ao lugar.</span></div>`}</div>
  </div>`);
  document.body.appendChild(m);
  const r = ancora.getBoundingClientRect();
  const larg = Math.min(380, window.innerWidth - 16);
  m.style.width = `${larg}px`; m.style.left = `${Math.max(8, r.right - larg)}px`; m.style.top = `${r.bottom + 6}px`;
  m.onclick = async (e) => {
    if (e.target.closest('[data-limpar-notif]')) { notificacoes.splice(0); guardarNotificacoes(); m.remove(); return; }
    const b = e.target.closest('button[data-i]'); if (!b) return;
    const n = notificacoes[+b.dataset.i]; m.remove();
    if (n?.link) (await import('./central.js')).irPara(n.link);
  };
  setTimeout(() => document.addEventListener('click', function fora(e) { if (!m.contains(e.target)) { m.remove(); document.removeEventListener('click', fora); } }), 0);
}

function ligarNotificacoes() {
  bolhaNotificacoes();
  ouvir('jobs', async (p) => {
    const j = p.new; if (!j || p.eventType !== 'UPDATE') return;
    if (!['concluido', 'erro'].includes(j.status) || p.old?.status === j.status) return;
    if (['chat', 'analisar_conversa', 'whatsapp_conectar', 'whatsapp_codigo', 'instagram', 'agente_ciclo'].includes(j.tipo) && j.status === 'concluido') return;
    const { nomeDoJob, linkDoJob, irPara } = await import('./central.js');
    const nome = nomeDoJob(j), link = linkDoJob(j);
    const s = j.saida || {};
    const texto = j.status === 'erro' ? (j.erro || '').slice(0, 90)
      : j.tipo === 'enriquecer_lista' ? `${s.atualizados ?? '?'} de ${s.pedidos ?? '?'} leads atualizados · toque pra ver quais` : (j.progresso || '').slice(0, 90);
    notificar({ chave: `job:${j.id}:${j.status}`, tipo: j.status === 'erro' ? 'erro' : 'tarefa', icone: j.status === 'erro' ? 'alerta' : 'checkc', titulo: `${nome} ${j.status === 'erro' ? 'falhou' : 'pronta'}`, texto, link });
    if (j.status === 'concluido') toast(`${nome}: pronta`, 'ok', link ? { acao: { rotulo: 'Ver resultado', fn: () => irPara(link) } } : {});
    else toast(`${nome} falhou: ${(j.erro || '').slice(0, 90)}`, 'erro', link ? { acao: { rotulo: 'Abrir', fn: () => irPara(link) } } : {});
  });
  // O que os agentes decidem e precisa de você: leva direto ao lead na Mesa (com o especialista no título)
  const especialistas = new Map();
  ouvir('agente_eventos', async (p) => {
    const e = p.new;
    if (p.eventType !== 'INSERT' || !e?.empresa_id || !['mensagem', 'precisa_marcelo', 'encerrar'].includes(e.decisao)) return;
    if (!especialistas.size) { const { data } = await sb.from('especialistas').select('id,nome'); (data || []).forEach((x) => especialistas.set(x.id, x.nome)); }
    const { data: ag } = await sb.from('agentes').select('especialista_id,precisa_de_voce').eq('empresa_id', e.empresa_id).maybeSingle();
    const quem = especialistas.get(ag?.especialista_id) || 'Agente';
    const emp = estado.empresas.find((x) => x.id === e.empresa_id)?.nome || 'um lead';
    const titulo = { mensagem: `${quem}: mensagem pronta pra ${emp}`, precisa_marcelo: `${quem} precisa de você em ${emp}`, encerrar: `${quem} recomenda parar com ${emp}` }[e.decisao];
    // Mensagem pronta: o aviso já mostra o começo do texto proposto, pra saber o que vai aprovar antes de abrir
    const { data: rd } = e.decisao === 'mensagem' ? await sb.from('disparos').select('texto').eq('empresa_id', e.empresa_id).eq('status', 'rascunho').order('criado_em', { ascending: false }).limit(1) : { data: null };
    notificar({ chave: `ev:${e.id}`, tipo: e.decisao === 'mensagem' ? 'aprovacao' : 'agente', icone: e.decisao === 'mensagem' ? 'check' : 'robo', titulo,
      texto: (rd?.[0]?.texto ? `«${rd[0].texto}»` : ag?.precisa_de_voce || e.leitura || e.porque || '').slice(0, 90), link: `#/caixa?lead=${e.empresa_id}` });
  });
  ouvir('whatsapp_mensagens', async (p) => {
    if (p.eventType !== 'INSERT' || p.new?.direcao !== 'in') return;
    contadoresDepois();
    // Só avisa de conversa ligada a uma ficha do CRM; pessoal (silenciada) ou número solto não interrompe o trabalho.
    const { data: c } = await sb.from('whatsapp_conversas').select('silenciada, empresa_id').eq('id', p.new.conversa_id).maybeSingle();
    if (c?.silenciada || !c?.empresa_id) return;
    const emp = estado.empresas.find((x) => x.id === c.empresa_id)?.nome;
    notificar({ chave: `msg:${p.new.id}`, tipo: 'conversa', icone: 'whatsapp', titulo: emp ? `${emp} respondeu` : 'Nova mensagem no WhatsApp', texto: (p.new.texto || '[mídia]').slice(0, 70), link: `#/caixa?conv=${p.new.conversa_id}` });
  });
  ouvir('whatsapp_conversas', () => contadoresDepois());
  ouvir('agenda', () => contadoresDepois());
  ouvir('tarefas', () => contadoresDepois());
  ouvir('agentes', () => contadoresDepois());
  // A Mesa conhece a trava do passo 2 (mensagem que espera o lead não conta); com ela aberta, o número dela vale
  window.addEventListener('hounder:contador', (ev) => {
    const { rota, n, ids } = ev.detail || {};
    if (!(rota in contadores)) return;
    if (ids && rota === 'agentes') idsMesa = new Set(ids);
    if (ids && rota === 'disparos') idsAprovar = new Set(ids);
    if (ids && rota === 'caixa') idsCaixa = new Set(ids);
    const antes = [contadores[rota], contadores.caixa];
    contadores[rota] = n; somarEnvios();
    if (antes[0] !== n || antes[1] !== contadores.caixa) desenharNav();
  });
  ouvir('disparos', () => contadoresDepois());
  ouvir('empresas', () => contadoresDepois());
  ouvir('farejador_status', () => desenharFarejador());
  ouvir('_conexao', ({ status }) => {
    const p = $('#tempo-real .ponto');
    if (p) { p.className = `ponto ${status === 'SUBSCRIBED' ? 'on' : status === 'CHANNEL_ERROR' || status === 'TIMED_OUT' ? 'off' : 'meio'}`; }
    const t = $('#tempo-real'); if (t) t.title = status === 'SUBSCRIBED' ? 'Tempo real ligado' : `Tempo real: ${status}`;
  });
  setInterval(desenharFarejador, 30000);
}

document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && estado.carregado) { e.preventDefault(); abrirPaleta(); }
});

/* =============================== Boot =============================== */
let iniciado = false;
async function iniciar(sessao) {
  estado.sessao = sessao;
  if (!sessao) { iniciado = false; estado.carregado = false; telaLogin(); return; }
  if (iniciado) return;
  iniciado = true;
  telaCarregando();
  try {
    await tentar(carregarBase, 3);
  } catch (e) {
    iniciado = false;
    console.error(e);
    telaErroCarga(e);
    return;
  }
  if (!estado.eu) { telaSemAcesso(); return; }
  montarCasca();
  ligarTempoReal();
  ligarNotificacoes();
  atualizarContadores();
  window.addEventListener('hashchange', navegar);
  navegar();
}

// O callback do Supabase roda dentro da trava de autenticação: chamar o banco aqui dentro
// trava tudo. Por isso o trabalho sai do callback com setTimeout (recomendação do supabase-js).
sb.auth.onAuthStateChange((evento, sessao) => {
  if (evento === 'INITIAL_SESSION' || evento === 'SIGNED_IN') setTimeout(() => iniciar(sessao), 0);
  else if (evento === 'SIGNED_OUT') setTimeout(() => { iniciado = false; estado.carregado = false; desligarTempoReal(); history.replaceState(null, '', location.pathname); telaLogin(); }, 0);
  else if (evento === 'TOKEN_REFRESHED') estado.sessao = sessao;
  else if (evento === 'PASSWORD_RECOVERY') {
    import('./ui.js').then(({ perguntar }) => perguntar('Defina sua nova senha', { rotulo: 'Salvar senha', placeholder: 'Mínimo de 10 caracteres' }))
      .then(async (nova) => { if (nova && nova.length >= 10) { const { error } = await sb.auth.updateUser({ password: nova }); toast(error ? erroAmigavel(error) : 'Senha atualizada', error ? 'erro' : 'ok'); } });
  }
});

export { notificar, atualizarContadores };
