/* =============================================================================
   HOUNDER — Funis: os mapas de cartões (16/11/2026, pedido do Marcelo: "pode aplicar imediatamente e já levantar no
   Hounder"). Um mapa por cliente (o plano da conta: onde estamos e pra onde vamos), os funis visuais (de onde vem, a
   oferta, o upsell e o downsell) e as automações penduradas no passo em que disparam.
   Cartão vivo: a tarefa ligada diz se está atrasada, a automação ligada diz se está ligada ou rodando agora, o estágio
   conta os leads de agora. Os números do negócio do cliente (site, tráfego) não moram aqui: vão pro painel de cada
   cliente, que nasce quando a operação dele começar.
   O Drawflow (vendor/, MIT) só desenha e arrasta; o modelo é a linha da tabela funis (supabase/023_funis.sql).
   Desenho e decisões: ferramentas/hound-dog/PLANO-FUNIS.md.
   ============================================================================= */
import { sb, estado, ouvir, quem, criarJob, esperaAprovacao, farejadorOnline } from '../sb.js';
import { $, $$, esc, toast, debounce, confirmar, modal, menu, perguntar, erroAmigavel, linkWhats, copiar } from '../ui.js';
import { icone, logoHound, sparkClaude } from '../icones.js';
import { MARCAS } from '../marcas.js';
import { carregarVivo, estadoAoVivo } from '../automacoes.js';
import { pendente, enviarMensagem, novaMensagem, htmlMensagemEditavel, ligarEdicao } from '../mensagens.js';

/* ------------------------------ vocabulário ------------------------------ */
const TIPOS = {
  etapa: { nome: 'Etapa', icone: 'checkc', padrao: 'futuro', novo: 'Nova etapa' },
  origem: { nome: 'Origem', icone: 'radar', padrao: 'futuro', novo: 'De onde vem', canal: 'instagram' },
  pagina: { nome: 'Página', icone: 'globo', padrao: 'futuro', novo: 'Nova página', canal: 'site' },
  msg: { nome: 'Mensagem', icone: 'comentario', padrao: 'futuro', novo: 'Nova mensagem', canal: 'whatsapp' },
  conteudo: { nome: 'Posts', icone: 'grade', padrao: 'futuro', novo: 'Novos posts', canal: 'instagram' },
  oferta: { nome: 'Oferta', icone: 'tag', padrao: 'hipotese', novo: 'Nova oferta', canal: 'dinheiro' },
  auto: { nome: 'Automação', icone: 'raio', padrao: 'falta', novo: 'Nova automação' },
  decisao: { nome: 'Decisão', icone: 'alvo', padrao: 'voce', novo: 'Nova decisão' },
  fase: { nome: 'Estágio', icone: 'filtro', padrao: 'fase', novo: 'Novo estágio' },
};
const NOVOS = ['origem', 'pagina', 'etapa', 'msg', 'conteudo', 'oferta', 'auto', 'decisao'];
const ESTADOS = {
  feito: 'Feito', andando: 'Andando', voce: 'Sua vez', espera: 'Com outra pessoa', agendado: 'Tem data', futuro: 'Depois',
  fechado: 'De boca', hipotese: 'Hipótese', sozinho: 'Roda sozinho', botao: 'Você aperta', desligada: 'Desligada', falta: 'Não existe', fase: '',
};
const ESTADOS_DO_TIPO = {
  etapa: ['feito', 'andando', 'voce', 'espera', 'agendado', 'futuro'],
  origem: ['feito', 'andando', 'futuro', 'hipotese'],
  pagina: ['feito', 'andando', 'voce', 'futuro', 'hipotese'],
  msg: ['feito', 'voce', 'espera', 'futuro'],
  conteudo: ['futuro', 'voce', 'espera', 'agendado', 'feito'],
  oferta: ['fechado', 'hipotese', 'feito'],
  auto: ['falta', 'sozinho', 'botao', 'agendado', 'desligada'],
  decisao: ['voce', 'espera', 'futuro', 'feito'],
  fase: ['fase'],
};
const rotuloEstado = (c, e = c.estado) => {
  if (e === 'espera' && c.quem) return c.quem;
  if (c.tipo === 'msg' && e === 'feito') return 'Enviada';
  if (c.tipo === 'conteudo' && e === 'feito') return 'Publicados';
  if (c.tipo === 'decisao' && e === 'feito') return 'Decidido';
  if (c.tipo === 'oferta' && e === 'feito') return 'Fechado';
  if (['origem', 'pagina'].includes(c.tipo) && e === 'feito') return 'No ar';
  return ESTADOS[e] ?? '';
};
const OFERTAS = { principal: 'Principal', upsell: 'Upsell', downsell: 'Downsell', cross: 'Cross-sell', recorrencia: 'Recorrência', outro: 'Outro' };
const ORDEM_POST = ['falta', 'esboco', 'aprovado', 'agendado', 'publicado'];
const SITU_POST = { falta: 'Ainda não existe', esboco: 'Esboço', aprovado: 'Aprovado', agendado: 'Agendado', publicado: 'Publicado' };
const PRONTO = ['aprovado', 'agendado', 'publicado'];
const semValor = (v) => v == null || v === '';

/* O ícone de cada cartão: marca (Simple Icons, ver marcas.js) ou um genérico do Hounder */
const GENERICOS = {
  site: { nome: 'Site', icone: 'globo', cor: '#5aa2f0' },
  formulario: { nome: 'Formulário', icone: 'lista', cor: '#94a3b8' },
  pagina: { nome: 'Página', icone: 'quadros', cor: '#94a3b8' },
  dinheiro: { nome: 'Dinheiro', icone: 'dinheiro', cor: '#25d366' },
  contrato: { nome: 'Contrato', icone: 'arquivo', cor: '#f4c430' },
  documento: { nome: 'Documento', icone: 'arquivo', cor: '#94a3b8' },
  agenda: { nome: 'Agenda', icone: 'agenda', cor: '#a78bfa' },
  pessoa: { nome: 'Pessoa', icone: 'clientes', cor: '#94a3b8' },
  fotos: { nome: 'Fotos', icone: 'imagem', cor: '#94a3b8' },
  video: { nome: 'Vídeo', icone: 'video', cor: '#ff7a1a' },
  estrela: { nome: 'Avaliação', icone: 'estrela', cor: '#f4c430' },
  telefone: { nome: 'Ligação', icone: 'telefone', cor: '#94a3b8' },
  anuncio: { nome: 'Anúncio', icone: 'alvo', cor: '#ff7a1a' },
  hounder: { nome: 'Hounder', cor: '#ff7a1a' },
};
const ORDEM_CANAIS = ['googlemaps', 'google', 'googleads', 'instagram', 'whatsapp', 'meta', 'facebook', 'tiktok', 'youtube', 'gmail',
  'googleanalytics', 'googlesearchconsole', 'googledrive', 'googlecalendar', 'claude', 'site', 'pagina', 'formulario', 'dinheiro',
  'contrato', 'documento', 'agenda', 'pessoa', 'fotos', 'video', 'estrela', 'telefone', 'anuncio', 'hounder'];
function marcaHtml(canal, tipo) {
  // O Claude no Hounder é o mascote de pixel desde 15/11/2026 (pedido do Marcelo), não o logo da marca
  if (canal === 'claude') return `<span class="fn-marca" style="--cor:#D97757" title="Claude">${sparkClaude(17)}</span>`;
  const m = MARCAS[canal];
  if (m) return `<span class="fn-marca" style="--cor:${m.cor}" title="${esc(m.nome)}"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${m.d}"/></svg></span>`;
  const g = GENERICOS[canal];
  if (canal === 'hounder') return `<span class="fn-marca" style="--cor:${g.cor}" title="Hounder">${logoHound(19).replace('class="logo-hound"', 'class="logo-hound fn-hound"')}</span>`;
  if (g) return `<span class="fn-marca" style="--cor:${g.cor}" title="${esc(g.nome)}">${icone(g.icone)}</span>`;
  return `<span class="fn-marca">${icone((TIPOS[tipo] || TIPOS.etapa).icone)}</span>`;
}
const nomeCanal = (c) => (c === 'claude' ? 'Claude' : MARCAS[c]?.nome || GENERICOS[c]?.nome || '');

/* Modelos de mapa novo: cliente novo nasce do "Do sim em diante"; o funil de vendas mostra onde entram upsell e downsell */
const MODELOS = {
  livre: { rotulo: 'Em branco', sub: 'Só o canvas. Você puxa os cartões.', faixas: [], cartoes: [], ligacoes: [] },
  cliente: {
    rotulo: 'Do sim em diante', sub: 'O plano da conta: o que a Horus entrega, o que espera de quem e a próxima oferta.',
    faixas: [{ nome: 'Entrega', x: 360, y: 40 }, { nome: 'Conta', x: 360, y: 460 }],
    cartoes: [
      { id: 'fechou', tipo: 'etapa', estado: 'feito', canal: 'contrato', x: 40, y: 260, titulo: 'Fechou', linha: 'O que foi combinado e quando.' },
      { id: 'entrega1', tipo: 'etapa', estado: 'futuro', canal: 'site', x: 360, y: 90, titulo: 'Primeira entrega', linha: 'O que a Horus entrega primeiro.' },
      { id: 'aviso', tipo: 'msg', estado: 'futuro', canal: 'whatsapp', x: 680, y: 90, titulo: 'Avisar que ficou pronto', linha: 'A mensagem fica dentro do cartão.' },
      { id: 'proxima', tipo: 'oferta', oferta: 'upsell', estado: 'hipotese', canal: 'dinheiro', x: 1000, y: 90, titulo: 'Próxima oferta', linha: 'Depois da entrega elogiada, nunca meses depois.' },
      { id: 'contrato', tipo: 'decisao', estado: 'voce', canal: 'contrato', x: 360, y: 510, titulo: 'Contrato assinado', linha: 'O que falta pra assinar.' },
      { id: 'pagamento', tipo: 'oferta', oferta: 'principal', estado: 'hipotese', canal: 'dinheiro', x: 680, y: 510, titulo: 'Primeiro pagamento', linha: 'Quanto e quando entra.' },
    ],
    ligacoes: [['fechou', 'entrega1'], ['entrega1', 'aviso'], ['aviso', 'proxima'], ['fechou', 'contrato'], ['contrato', 'pagamento']],
  },
  vendas: {
    rotulo: 'Funil de vendas', sub: 'De onde vem, a página, a oferta principal, o upsell pra quem comprou e o downsell pra quem não comprou.',
    faixas: [{ nome: 'De onde vem', x: 40, y: 40 }, { nome: 'A venda', x: 360, y: 40 }, { nome: 'Depois do sim', x: 1640, y: 40 }],
    cartoes: [
      { id: 'o_insta', tipo: 'origem', estado: 'futuro', canal: 'instagram', x: 40, y: 100, titulo: 'Instagram', linha: 'Post, reels ou direct.' },
      { id: 'o_google', tipo: 'origem', estado: 'futuro', canal: 'googlemaps', x: 40, y: 290, titulo: 'Google', linha: 'Perfil da empresa e busca.' },
      { id: 'o_anuncio', tipo: 'origem', estado: 'hipotese', canal: 'meta', x: 40, y: 480, titulo: 'Anúncio', linha: 'Meta Ads, quando houver verba.' },
      { id: 'pagina', tipo: 'pagina', estado: 'futuro', canal: 'site', x: 360, y: 290, titulo: 'Página da oferta', linha: 'Onde a pessoa decide.' },
      { id: 'principal', tipo: 'oferta', oferta: 'principal', estado: 'hipotese', canal: 'dinheiro', x: 680, y: 290, titulo: 'Oferta principal', linha: 'O que se compra primeiro, e por quanto.' },
      { id: 'upsell', tipo: 'oferta', oferta: 'upsell', estado: 'hipotese', canal: 'dinheiro', x: 1000, y: 110, titulo: 'Upsell', linha: 'Logo depois do sim: a versão maior.' },
      { id: 'downsell', tipo: 'oferta', oferta: 'downsell', estado: 'hipotese', canal: 'dinheiro', x: 1000, y: 470, titulo: 'Downsell', linha: 'Pra quem disse não: a versão menor.' },
      { id: 'obrigado', tipo: 'pagina', estado: 'futuro', canal: 'pagina', x: 1320, y: 290, titulo: 'Obrigado', linha: 'O momento mais quente: a próxima oferta entra aqui.' },
      { id: 'recuperar', tipo: 'msg', estado: 'futuro', canal: 'whatsapp', x: 1320, y: 560, titulo: 'Recuperar quem não comprou', linha: 'Uma mensagem, sem pressão.' },
      { id: 'a_obrigado', tipo: 'auto', estado: 'falta', canal: 'whatsapp', x: 1640, y: 110, titulo: 'Mensagem de obrigado', quando: 'a pessoa compra', entao: 'mensagem de obrigado pronta pra você aprovar.' },
      { id: 'posvenda', tipo: 'etapa', estado: 'futuro', canal: 'estrela', x: 1640, y: 380, titulo: 'Pós-venda', linha: 'Avaliação, indicação e a próxima compra.' },
    ],
    ligacoes: [['o_insta', 'pagina'], ['o_google', 'pagina'], ['o_anuncio', 'pagina'], ['pagina', 'principal'], ['principal', 'upsell'],
      ['principal', 'downsell', 2], ['upsell', 'obrigado'], ['upsell', 'obrigado', 2], ['downsell', 'obrigado'], ['downsell', 'recuperar', 2],
      ['obrigado', 'a_obrigado'], ['obrigado', 'posvenda']],
  },
};
const MODELO_ROTULO = { cliente: 'Do sim em diante', aquisicao: 'A esteira', vendas: 'Funil de vendas', recuperacao: 'Recuperação', campanha: 'Campanha', livre: 'Mapa livre' };

/* ------------------------------ datas da Bahia ------------------------------ */
const diaBahia = (d) => new Date(d).toLocaleDateString('en-CA', { timeZone: 'America/Bahia' });
const ddmm = (d) => new Date(d).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', timeZone: 'America/Bahia' });

/* ------------------------------ o desenhista (Drawflow, carregado uma vez) ------------------------------ */
let promessaDrawflow = null;
function carregarDrawflow() {
  if (window.Drawflow) return Promise.resolve();
  if (!promessaDrawflow) {
    promessaDrawflow = new Promise((ok, falha) => {
      if (!document.querySelector('link[data-drawflow]')) {
        const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'vendor/drawflow.min.css'; l.dataset.drawflow = '1';
        document.head.appendChild(l);
      }
      const s = document.createElement('script'); s.src = 'vendor/drawflow.min.js'; s.async = true;
      s.onload = () => ok();
      s.onerror = () => { promessaDrawflow = null; falha(new Error('O desenhista do mapa não carregou (vendor/drawflow.min.js).')); };
      document.head.appendChild(s);
    });
  }
  return promessaDrawflow;
}

/* =============================================================================
   A tela
   ============================================================================= */
export default async function funis(v, { params = {} } = {}) {
  v.className = 'vista cheia fn-vista';
  v.innerHTML = `<div class="fn">
    <nav class="fn-contas" data-contas aria-label="Mapas"></nav>
    <section class="fn-conta">
      <div class="fn-cab">
        <div class="fn-nome"><h1 data-nome>Funis</h1><p data-sub>Carregando os mapas…</p></div>
        <div class="fn-acoes">
          <span class="fn-salvo" data-salvo></span>
          <button class="btn sm" type="button" data-novo-mapa aria-label="Novo mapa">${icone('mais')}<span class="fn-so-pc">Novo mapa</span></button>
          <button class="btn icone sm fantasma" type="button" data-menu-mapa aria-label="Mais opções do mapa">${icone('pontos')}</button>
        </div>
      </div>
      <div class="fn-palco" data-palco>
        <div class="fn-legenda" data-legenda>
          <span><i class="fn-p feito"></i>Feito <b data-n="feito"></b></span>
          <span><i class="fn-p voce"></i>Sua vez <b data-n="voce"></b></span>
          <span><i class="fn-p espera"></i>Com outra pessoa <b data-n="espera"></b></span>
          <span><i class="fn-p agendado"></i>Tem data <b data-n="agendado"></b></span>
          <span><i class="fn-p ligada"></i>Ligada <b data-n="ligada"></b></span>
          <span><i class="fn-p rodando"></i>Rodando agora <b data-n="rodando"></b></span>
          <span><i class="fn-p hipotese"></i>Hipótese ou não existe <b data-n="hipotese"></b></span>
          <span class="fn-sep"></span>
          <span><svg width="34" height="8" aria-hidden="true"><path d="M0 4h34" stroke="currentColor" stroke-width="2"/></svg>já aconteceu ou anda sozinho</span>
          <span><svg width="34" height="8" aria-hidden="true"><path d="M0 4h34" stroke="currentColor" stroke-width="2" stroke-dasharray="5 5"/></svg>depende de alguém</span>
        </div>
        <div class="fn-dica" data-dica hidden>
          <p style="margin:0"><b>Arraste</b> os cartões e o fundo. <b>Puxe a bolinha</b> da direita pra ligar dois cartões. <b>Clique</b> num cartão pra abrir.</p>
          <button class="btn prim sm" type="button" data-dica-ok>Entendi</button>
        </div>
        <div class="fn-tela">
          <div id="fn-canvas" tabindex="0" aria-label="Mapa de cartões"></div>
          <div class="fn-acao-linha" data-acao-linha hidden><span>Ligação selecionada</span><button class="btn perigo sm" type="button" data-apagar-linha>Apagar ligação</button></div>
        </div>
        <div class="fn-barra">
          <div class="fn-ferramentas" aria-label="Novo cartão"><span class="fn-rot">Novo</span>${NOVOS.map((t) => `<button type="button" data-novo="${t}">${icone(TIPOS[t].icone)}${TIPOS[t].nome}</button>`).join('')}</div>
          <div class="fn-zoom" aria-label="Zoom">
            <button type="button" data-z="-" aria-label="Afastar">−</button>
            <button type="button" data-z="tudo">Ver tudo</button>
            <button type="button" data-z="+" aria-label="Aproximar">+</button>
          </div>
        </div>
        <aside class="fn-gaveta" data-gaveta aria-label="Detalhes do cartão" hidden></aside>
      </div>
    </section>
  </div>`;

  const canvas = $('#fn-canvas', v);
  const gaveta = $('[data-gaveta]', v);
  const palco = $('[data-palco]', v);

  try { await carregarDrawflow(); } catch (e) {
    $('.fn-conta', v).innerHTML = `<div class="vazio">${icone('alerta')}<b>O mapa não abriu</b><span>${esc(e.message)}</span></div>`;
    return;
  }

  /* ------------------------------ estado ------------------------------ */
  let mapas = [];
  let mapa = null;            // a linha aberta (funis)
  let cartoes = [], ligacoes = [];
  let editor = null, carregando = false, aberto = null;
  const paraDf = new Map(), paraCartao = new Map();
  const vivo = { rotinas: {}, jobs: [], tarefas: new Map(), aprovar: 0, msgs: [] };
  let tSalvar = null, salvando = false, ultimoSalvoEm = 0;
  const limpezas = [];

  const cartao = (id) => cartoes.find((c) => c.id === id);
  const noDe = (id) => document.getElementById(`node-${paraDf.get(id)}`);
  // Oferta de venda tem duas saídas: em cima quem comprou, embaixo quem não comprou (onde entra o downsell)
  const saidas = (c) => (c.tipo === 'oferta' && c.oferta !== 'outro' ? 2 : 1);
  const empresaDoMapa = (m = mapa) => (m?.empresa_id ? estado.empresas.find((e) => e.id === m.empresa_id) : null);

  /* ------------------------------ salvar ------------------------------ */
  const marcaSalvo = (txt, erro = false) => { const s = $('[data-salvo]', v); if (s) { s.textContent = txt; s.classList.toggle('erro', erro); } };
  async function salvarAgora() {
    clearTimeout(tSalvar); tSalvar = null;
    if (!mapa) return;
    salvando = true;
    // Copia antes de esperar o banco: se você trocar de mapa no meio, a cópia do mapa antigo não recebe os cartões do novo
    const id = mapa.id, cs = structuredClone(cartoes), ls = structuredClone(ligacoes);
    const { data, error } = await sb.from('funis').update({ cartoes: cs, ligacoes: ls, atualizado_por: quem() }).eq('id', id).select('atualizado_em').maybeSingle();
    salvando = false;
    if (error) { marcaSalvo('Não salvou', true); toast(`O mapa não salvou: ${erroAmigavel(error)}`, 'erro'); return; }
    ultimoSalvoEm = Date.now();
    const m = mapas.find((x) => x.id === id); if (m) { m.cartoes = cs; m.ligacoes = ls; m.atualizado_em = data?.atualizado_em; }
    if (mapa?.id === id) marcaSalvo(`Salvo às ${new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`);
  }
  function salvar() { marcaSalvo('Salvando…'); clearTimeout(tSalvar); tSalvar = setTimeout(salvarAgora, 700); }
  const aoSair = () => { if (tSalvar) salvarAgora(); };
  addEventListener('beforeunload', aoSair);
  limpezas.push(() => removeEventListener('beforeunload', aoSair));

  /* ------------------------------ ao vivo ------------------------------ */
  async function carregarTarefas() {
    const ids = [...new Set(mapas.flatMap((m) => (m.cartoes || []).flatMap((c) => c.tarefas_ids || [])))];
    if (!ids.length) { vivo.tarefas = new Map(); return; }
    const { data } = await sb.from('tarefas').select('id,titulo,status,prazo,responsavel,motivo_trava').in('id', ids);
    vivo.tarefas = new Map((data || []).map((t) => [t.id, t]));
  }
  async function carregarAprovar() {
    const { data } = await sb.from('disparos').select('empresa_id,passo,tipo,status,sugerido_para').eq('status', 'rascunho');
    vivo.aprovar = new Set((data || []).filter(esperaAprovacao).map((d) => d.empresa_id)).size;
  }
  /* As mensagens do cartão moram em mensagens_combinadas (migração 025): o mesmo texto da ficha e da pasta do cliente */
  async function carregarMsgs() {
    const { data } = await sb.from('mensagens_combinadas').select('*').not('funil_id', 'is', null).neq('status', 'descartada').order('ordem').order('criado_em');
    vivo.msgs = data || [];
  }
  const msgsDe = (c) => vivo.msgs.filter((m) => m.funil_id === mapa?.id && m.cartao === c.id);
  async function carregarTudoVivo() {
    const [a] = await Promise.all([carregarVivo(), carregarTarefas(), carregarAprovar(), carregarMsgs()]);
    vivo.rotinas = a.rotinas; vivo.jobs = a.jobs;
  }
  const contaEstagio = (id) => estado.empresas.filter((e) => e.estagio === id && !e.arquivado && ['lead', 'cliente'].includes(e.relacao)).length;
  function tarefasDe(c) {
    const ts = (c.tarefas_ids || []).map((id) => vivo.tarefas.get(id)).filter(Boolean);
    const hoje = diaBahia(Date.now());
    const abertas = ts.filter((t) => !['feita', 'cancelada'].includes(t.status));
    const atrasadas = abertas.filter((t) => t.prazo && diaBahia(t.prazo) < hoje).sort((a, b) => new Date(a.prazo) - new Date(b.prazo));
    return { ts, abertas, atrasadas, todasFeitas: ts.length > 0 && !abertas.length };
  }
  /** O estado que o cartão mostra: a automação ligada manda; o resto é o que você marcou. */
  function efetivo(c) {
    if (c.tipo === 'auto' && c.auto) {
      const a = estadoAoVivo(c.auto, vivo);
      return { estado: a.estado, rotulo: a.rotulo, vivo: a };
    }
    return { estado: c.estado, rotulo: rotuloEstado(c) };
  }

  /* ------------------------------ o cartão ------------------------------ */
  function htmlCartao(c) {
    const t = TIPOS[c.tipo] || TIPOS.etapa;
    const ef = efetivo(c);
    // O ícone já diz o canal (Instagram, WhatsApp...); o rótulo diz o tipo, e na oferta, que oferta é
    const tipoTxt = c.tipo === 'oferta' && c.oferta ? `${t.nome} · ${OFERTAS[c.oferta] || ''}` : t.nome;
    const topo = `<div class="fn-c-topo">${marcaHtml(c.canal, c.tipo)}<span class="fn-c-tipo">${esc(tipoTxt)}</span>${ef.rotulo ? `<span class="fn-c-estado"><i></i>${esc(ef.rotulo)}</span>` : ''}</div>`;
    if (c.tipo === 'fase') {
      const n = c.estagio ? contaEstagio(c.estagio) : c.num;
      return `<div class="fn-cartao fase">${topo}<div class="fn-c-titulo">${esc(c.titulo)}</div><div class="fn-c-numzao${String(n ?? '') === '0' || n === 0 ? ' zero' : ''}">${esc(n ?? '')}${c.estagio ? '<small>agora</small>' : ''}</div>${c.linha ? `<div class="fn-c-linha">${esc(c.linha)}</div>` : ''}</div>`;
    }
    const corpo = (c.quando != null || c.entao != null)
      ? `<div class="fn-c-qe"><span>Quando</span>${esc(c.quando || '…')}</div><div class="fn-c-qe"><span>Então</span>${esc(c.entao || '…')}</div>`
      : (c.linha ? `<div class="fn-c-linha">${esc(c.linha)}</div>` : '');
    const noar = c.ativo ? `<span class="fn-noar"><i></i>${esc(c.ativo)}</span>` : '';
    const med = c.medida ? `<div class="fn-c-medida${semValor(c.medida.val) ? ' falta' : ''}"><span>${esc(c.medida.rot)}</span><b>${semValor(c.medida.val) ? 'não medido' : esc(c.medida.val)}</b></div>` : '';
    const temPosts = Array.isArray(c.posts);
    const posts = temPosts ? `<div class="fn-c-posts">${c.posts.map((p) => `<i class="${esc(p.e)}" title="${esc(p.t)}: ${esc(SITU_POST[p.e] || p.e)}"></i>`).join('')}</div>` : '';
    const prontos = temPosts ? c.posts.filter((p) => PRONTO.includes(p.e)).length : 0;
    const tf = tarefasDe(c);
    const ms = msgsDe(c).filter((m) => m.status !== 'substituida');
    const nMsg = ms.length;
    const proxima = ms.find(pendente);
    const nPend = ms.filter(pendente).length;
    // A mensagem que falta mandar aparece no próprio cartão, com o botão verde (16/11, pedido do Marcelo). O botão só
    // aparece quando o cartão está na sua vez: mensagem que depende de outro passo fica à vista, mas sem botão.
    const bolha = proxima && (proxima.texto || '').trim() ? `<div class="fn-c-msg">
        <div class="fn-c-msg-cab"><span>${esc(proxima.rotulo || 'Mensagem')}</span>${nPend > 1 ? `<small>1 de ${nPend}</small>` : ''}</div>
        <div class="fn-c-bolha">${esc(proxima.texto)}</div>
        ${proxima.nota ? `<div class="fn-c-msg-nota">${esc(proxima.nota)}</div>` : ''}
        <div class="fn-c-msg-pe">${efetivo(c).estado === 'voce' ? `<button type="button" class="fn-c-verde" data-enviar-direto="${proxima.id}">${icone('enviar')}Enviar</button>` : '<span class="fn-c-msg-depois">Sai quando chegar a vez</span>'}<button type="button" class="fn-c-editar" data-editar-msg>${icone('editar')}Editar</button></div>
      </div>` : '';
    const pe = [
      c.vivo === 'aprovar' ? `<span class="fn-num">${vivo.aprovar} ${vivo.aprovar === 1 ? 'lead' : 'leads'} pra aprovar</span>` : '',
      c.num ? `<span class="fn-num">${esc(c.num)}</span>` : '',
      temPosts ? `<span>${prontos} de ${c.posts.length} prontos</span>` : '',
      tf.atrasadas.length ? `<span class="fn-atraso">atrasada desde ${ddmm(tf.atrasadas[0].prazo)}</span>` : '',
      tf.todasFeitas ? `<span class="fn-ok">${icone('check')}tarefa feita</span>` : '',
      c.data ? `<span>${esc(c.data)}</span>` : '',
      nMsg ? `<span title="Mensagens deste cartão: ${nMsg - nPend} enviada(s), ${nPend} pra mandar">${icone('comentario')}${nMsg - nPend}/${nMsg}</span>` : '',
    ].join('');
    return `<div class="fn-cartao">${topo}<div class="fn-c-titulo">${esc(c.titulo)}</div>${noar}${corpo}${med}${posts}${bolha}<div class="fn-c-pe">${pe}</div></div>`;
  }
  function pintarNo(c) {
    const no = noDe(c.id);
    if (!no) return;
    const ef = efetivo(c);
    no.dataset.estado = ef.estado;
    no.dataset.tipo = c.tipo;
    no.dataset.saidas = String(saidas(c));
    no.tabIndex = 0;
    no.setAttribute('role', 'button');
    no.setAttribute('aria-label', `${(TIPOS[c.tipo] || TIPOS.etapa).nome}: ${c.titulo}. ${ef.rotulo || ''}`);
  }
  function refrescarNo(c) {
    const no = noDe(c.id);
    if (!no) return;
    $('.drawflow_content_node', no).innerHTML = htmlCartao(c);
    pintarNo(c);
    editor.updateConnectionNodes(no.id);
  }
  function refrescarTodos() { cartoes.forEach(refrescarNo); pintarLinhas(); desenharContagens(); if (aberto) atualizarVivoDaGaveta(); }

  // Linha cheia: já aconteceu ou anda sozinho. Tracejada: depende de alguém. Correndo: a automação está rodando agora.
  const roda = (c) => !!c && ['ligada', 'rodando', 'sozinho'].includes(efetivo(c).estado);
  function linhaCheia(de, para) {
    if (!de || !para) return false;
    if (['feito', 'andando'].includes(efetivo(para).estado)) return true;
    return roda(de) || roda(para) || efetivo(para).estado === 'agendado' && para.tipo === 'auto';
  }
  function pintarLinhas() {
    for (const [a, b, s = 1] of ligacoes) {
      const svg = $(`.connection.node_out_node-${paraDf.get(a)}.node_in_node-${paraDf.get(b)}.output_${s}`, canvas);
      if (!svg) continue;
      const de = cartao(a), para = cartao(b);
      svg.classList.toggle('nao', s === 2);
      svg.classList.toggle('pend', s !== 2 && !linhaCheia(de, para));
      // Concluído fica verde (Marcelo, 16/11): a linha entre dois cartões feitos também
      svg.classList.toggle('ok', s !== 2 && !!de && !!para && efetivo(de).estado === 'feito' && efetivo(para).estado === 'feito');
      svg.classList.toggle('vez', s !== 2 && !!para && efetivo(para).estado === 'voce');
      svg.classList.toggle('vivo', [de, para].some((x) => x && efetivo(x).estado === 'rodando'));
    }
  }

  /* ------------------------------ lista da esquerda, cabeçalho e legenda ------------------------------ */
  function desenharContas() {
    const vezDe = (m) => (m.id === mapa?.id ? cartoes : m.cartoes || []).filter((c) => c.estado === 'voce').length;
    const linha = (m) => {
      const e = empresaDoMapa(m), vez = vezDe(m);
      const sub = [e && e.nome !== m.nome ? e.nome : null, MODELO_ROTULO[m.modelo] || m.modelo].filter(Boolean).join(' · ');
      return `<button type="button" class="fn-ct" data-mapa="${m.id}"${m.id === mapa?.id ? ' aria-current="page"' : ''}>
        <span class="fn-ct-nome">${esc(m.nome)}</span><span class="fn-ct-sub">${esc(sub)}</span>
        ${vez ? `<span class="fn-ct-vez" title="${vez} ${vez > 1 ? 'cartões' : 'cartão'} na sua vez">${vez}</span>` : ''}</button>`;
    };
    const comMapa = new Set(mapas.map((m) => m.empresa_id).filter(Boolean));
    const semMapa = estado.empresas.filter((e) => !e.arquivado && !comMapa.has(e.id) && (e.relacao === 'cliente' || ['proposta', 'negociacao'].includes(e.estagio)))
      .sort((a, b) => a.nome.localeCompare(b.nome));
    const clientes = mapas.filter((m) => m.empresa_id), horus = mapas.filter((m) => !m.empresa_id);
    $('[data-contas]', v).innerHTML = `
      <div class="fn-grupo"><h2>Clientes</h2>${clientes.map(linha).join('')}
        ${semMapa.map((e) => `<button type="button" class="fn-ct sem" data-criar="${e.id}" title="Criar o mapa deste cliente"><span class="fn-ct-nome">${esc(e.nome)}</span><span class="fn-ct-sub">Sem mapa ainda</span><span class="fn-ct-vez">criar</span></button>`).join('')}
        ${!clientes.length && !semMapa.length ? '<p class="fn-contas-pe" style="margin:0">Nenhum cliente com mapa.</p>' : ''}</div>
      <div class="fn-grupo"><h2>A Horus</h2>${horus.map(linha).join('') || '<p class="fn-contas-pe" style="margin:0">Nenhum mapa da Horus.</p>'}</div>
      <p class="fn-contas-pe">Os números do site, do Google e do Instagram de cada cliente ficam em <a href="#/painel">Clientes › Painel</a>.</p>`;
  }
  function desenharCab() {
    const e = empresaDoMapa();
    $('[data-nome]', v).textContent = mapa ? mapa.nome : 'Funis';
    $('[data-sub]', v).textContent = mapa ? [e && e.nome !== mapa.nome ? e.nome : null, MODELO_ROTULO[mapa.modelo], mapa.descricao].filter(Boolean).join(' · ') : 'Crie o primeiro mapa.';
  }
  function desenharContagens() {
    const conta = { feito: 0, voce: 0, espera: 0, agendado: 0, ligada: 0, rodando: 0, hipotese: 0 };
    for (const c of cartoes) {
      const e = efetivo(c).estado;
      if (e === 'feito') conta.feito++; else if (e === 'voce') conta.voce++; else if (e === 'espera') conta.espera++;
      else if (e === 'agendado') conta.agendado++; else if (['ligada', 'sozinho'].includes(e)) conta.ligada++;
      else if (e === 'rodando') conta.rodando++; else if (['hipotese', 'falta'].includes(e)) conta.hipotese++;
    }
    $$('[data-legenda] [data-n]', v).forEach((b) => { b.textContent = String(conta[b.dataset.n] ?? ''); });
    desenharContas();
  }

  /* ------------------------------ câmera ------------------------------ */
  // De longe o cartão encolhe pra ícone, título, estado e número (ver "de longe" no CSS). Mudou o tamanho: refaz as linhas.
  const LONGE = 0.62;
  function aoZoom(z) {
    const longe = z < LONGE;
    if (canvas.classList.contains('longe') === longe) return;
    canvas.classList.toggle('longe', longe);
    requestAnimationFrame(() => cartoes.forEach((c) => { const no = noDe(c.id); if (no) editor.updateConnectionNodes(no.id); }));
  }
  function aplicarCamera(z, x, y) {
    editor.zoom = z; editor.zoom_last_value = z; editor.canvas_x = x; editor.canvas_y = y;
    editor.precanvas.style.transform = `translate(${x}px, ${y}px) scale(${z})`;
    aoZoom(z);
  }
  function verTudo() {
    if (!cartoes.length) { aplicarCamera(1, 0, 0); return; }
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const cx = r.width / 2, cy = r.height / 2;
    const caixas = cartoes.map((c) => { const no = noDe(c.id); return { x: c.x, y: c.y, w: no?.offsetWidth || 248, h: no?.offsetHeight || 150 }; });
    const x0 = Math.min(...caixas.map((b) => b.x)), y0 = Math.min(...caixas.map((b) => b.y)) - 44;
    const x1 = Math.max(...caixas.map((b) => b.x + b.w)), y1 = Math.max(...caixas.map((b) => b.y + b.h));
    if (r.width < 760) {
      // No celular o mapa inteiro fica ilegível: abre no começo, num zoom que dá pra ler
      const z = 0.62;
      const primeiro = cartoes.reduce((a, b) => (b.x < a.x ? b : a));
      aplicarCamera(z, 14 - cx - (primeiro.x - cx) * z, 40 - cy - (primeiro.y - cy) * z);
      return;
    }
    const folgaTopo = 40, folgaBase = 24, margem = 28;
    const z = Math.max(0.25, Math.min(1, (r.width - margem * 2) / (x1 - x0), (r.height - folgaTopo - folgaBase) / (y1 - y0)));
    const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
    const alvoY = folgaTopo + (r.height - folgaTopo - folgaBase) / 2;
    aplicarCamera(z, -(mx - cx) * z, alvoY - cy - (my - cy) * z);
  }
  /** Ao abrir: se o mapa inteiro só cabe pequeno demais pra ler, abre no começo dele num zoom de leitura.
   *  O "Ver tudo" continua mostrando o mapa inteiro. */
  function abrirLegivel() {
    const r = canvas.getBoundingClientRect();
    if (!cartoes.length || !r.width || r.width < 760) return verTudo();
    const x0 = Math.min(...cartoes.map((c) => c.x));
    const y0 = Math.min(...cartoes.map((c) => c.y)) - 44;
    const x1 = Math.max(...cartoes.map((c) => c.x + (noDe(c.id)?.offsetWidth || 248)));
    const y1 = Math.max(...cartoes.map((c) => c.y + (noDe(c.id)?.offsetHeight || 150)));
    const folgaTopo = 40, folgaBase = 24;
    const caber = Math.min((r.width - 56) / (x1 - x0), (r.height - folgaTopo - folgaBase) / (y1 - y0));
    if (caber >= 0.42) return verTudo();
    const z = 0.55, cx = r.width / 2, cy = r.height / 2;
    const alturaVista = (r.height - folgaTopo - folgaBase) / z;
    const meioY = (y1 - y0) * z <= r.height - folgaTopo - folgaBase ? (y0 + y1) / 2 : y0 + alturaVista / 2;
    aplicarCamera(z, 28 - cx - (x0 - cx) * z, folgaTopo + (r.height - folgaTopo - folgaBase) / 2 - cy - (meioY - cy) * z);
  }
  const noCentro = () => {
    const r = canvas.getBoundingClientRect();
    return { x: r.width / 2 - editor.canvas_x / editor.zoom, y: r.height / 2 - editor.canvas_y / editor.zoom };
  };

  /* ------------------------------ montar um mapa ------------------------------ */
  function porNoCanvas(c) {
    const id = editor.addNode(c.id, 1, saidas(c), c.x, c.y, 'fn-no', {}, htmlCartao(c));
    paraDf.set(c.id, String(id));
    paraCartao.set(String(id), c.id);
    pintarNo(c);
  }
  function montar(m, { manterCamera = false } = {}) {
    const cam = manterCamera && editor ? [editor.zoom, editor.canvas_x, editor.canvas_y] : null;
    mapa = m;
    cartoes = structuredClone(m?.cartoes || []);
    ligacoes = structuredClone(m?.ligacoes || []);
    fecharGaveta();
    carregando = true;
    editor.clear();
    paraDf.clear(); paraCartao.clear();
    for (const f of m?.faixas || []) {
      const d = document.createElement('div');
      d.className = 'fn-faixa'; d.textContent = f.nome; d.style.left = `${f.x}px`; d.style.top = `${f.y - 40}px`;
      editor.precanvas.appendChild(d);
    }
    cartoes.forEach(porNoCanvas);
    ligacoes = ligacoes.filter(([a, b]) => paraDf.has(a) && paraDf.has(b));
    for (const [a, b, s = 1] of ligacoes) editor.addConnection(paraDf.get(a), paraDf.get(b), `output_${s}`, 'input_1');
    carregando = false;
    pintarLinhas();
    desenharCab();
    desenharContagens();
    marcaSalvo(m?.atualizado_em ? `Salvo às ${new Date(m.atualizado_em).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}` : '');
    try { if (m) localStorage.setItem('hounder-funis-mapa', m.id); } catch { /* sem armazenamento */ }
    requestAnimationFrame(() => {
      cartoes.forEach((c) => { const no = noDe(c.id); if (no) editor.updateConnectionNodes(no.id); });
      if (cam) aplicarCamera(...cam); else abrirLegivel();
    });
  }
  function abrirMapa(id) {
    if (id === mapa?.id) return;
    if (tSalvar) salvarAgora();
    const m = mapas.find((x) => x.id === id);
    if (m) montar(m);
  }

  /* ------------------------------ gaveta ------------------------------ */
  const ajustar = (ta) => { ta.style.height = 'auto'; ta.style.height = `${ta.scrollHeight + 2}px`; };
  function fecharGaveta() { aberto = null; gaveta.hidden = true; gaveta.innerHTML = ''; }
  function htmlVivo(c) {
    if (c.tipo === 'auto' && c.auto) {
      const a = efetivo(c).vivo;
      return `<div class="fn-g-sec" data-vivo><h3>Ao vivo <a href="#/automacoes">Ver todas</a></h3><div class="fn-g-vivo">
        <b><i class="${esc(a.estado)}"></i>${esc(a.rotulo)}</b><span>${esc(a.detalhe || '')}</span>
        <small>${esc([a.nome, a.quando, a.claude ? `Claude: ${a.claude}` : ''].filter(Boolean).join(' · '))}</small>
        <small>Liga e desliga em <a href="#/ajustes" style="color:var(--accent-2)">Ajustes</a>. A lógica mora no código do Farejador.</small></div></div>`;
    }
    if (c.tipo === 'auto') {
      return `<div class="fn-g-sec" data-vivo><h3>Ao vivo</h3><p class="fn-g-nota">Esta automação ainda não existe. Peça ao Claude no chat pra construir: ela roda no Farejador e este cartão passa a mostrar se está ligada ou rodando.</p></div>`;
    }
    if (c.tipo === 'fase' && c.estagio) {
      const n = contaEstagio(c.estagio);
      return `<div class="fn-g-sec" data-vivo><h3>Ao vivo <a href="#/esteira">Ver na esteira</a></h3><div class="fn-g-vivo"><b>${n} ${n === 1 ? 'lead' : 'leads'} neste estágio agora</b></div></div>`;
    }
    return '';
  }
  function htmlTarefas(c) {
    const tf = tarefasDe(c);
    if (!tf.ts.length && !(c.tarefas || []).length) return '';
    const nome = { a_fazer: 'A fazer', fazendo: 'Fazendo', travada: 'Travada', feita: 'Feita', cancelada: 'Cancelada' };
    const hoje = diaBahia(Date.now());
    const vivas = tf.ts.map((t) => {
      const atras = t.prazo && !['feita', 'cancelada'].includes(t.status) && diaBahia(t.prazo) < hoje;
      return `<div class="fn-g-tarefa"><span>${esc(t.titulo)}</span><span class="selo ${t.status === 'feita' ? 'verde' : t.status === 'travada' ? 'cinza' : ''}">${esc(nome[t.status] || t.status)}</span>
        <small>${esc(t.responsavel || '')}${t.prazo ? ` · prazo ${ddmm(t.prazo)}` : ''}${atras ? ' · <b>atrasada</b>' : ''}${t.status === 'travada' && t.motivo_trava ? ` · ${esc(t.motivo_trava)}` : ''}</small></div>`;
    }).join('');
    const velhas = (c.tarefas || []).map((x) => `<div class="fn-g-tarefa"><span>${esc(x.titulo)}</span><span class="selo cinza">foto</span><small>${esc(x.quem || '')}${x.prazo ? ` · prazo ${esc(x.prazo)}` : ''}</small></div>`).join('');
    return `<div class="fn-g-sec"><h3>Tarefas no Hounder <a href="#/tarefas">Abrir Tarefas</a></h3><p class="fn-g-nota">O cartão lê essas tarefas ao vivo: atrasou, ele fica vermelho; ficou feita, ele avisa.</p><div>${vivas}${velhas}</div></div>`;
  }
  function abrirGaveta(id, { focoNoTitulo = false, irParaEnvio = false } = {}) {
    const c = cartao(id);
    if (!c) return;
    aberto = id;
    const t = TIPOS[c.tipo] || TIPOS.etapa;
    const estados = ESTADOS_DO_TIPO[c.tipo] || ESTADOS_DO_TIPO.etapa;
    const opcoes = estados.map((e) => `<option value="${e}"${e === c.estado ? ' selected' : ''}>${esc(rotuloEstado({ ...c, quem: null }, e) || 'Estágio')}</option>`).join('');
    const comQE = c.tipo === 'auto' || c.quando != null || c.entao != null;
    const todas = msgsDe(c);
    const velhas = todas.filter((m) => m.status === 'substituida');
    const msgs = todas.filter((m) => m.status !== 'substituida').map((m) => htmlMensagemEditavel(m)).join('')
      + (velhas.length ? `<details class="fn-g-velhas"><summary>Versões antigas (${velhas.length})</summary>${velhas.map((m) => htmlMensagemEditavel(m)).join('')}</details>` : '');
    const med = c.medida
      ? `<div class="fn-g-sec"><h3>Número</h3><div class="fn-g-medida${semValor(c.medida.val) ? ' falta' : ''}"><span>${esc(c.medida.rot)}</span><b>${semValor(c.medida.val) ? 'Não medido' : esc(c.medida.val)}</b></div>${c.medida.de ? `<p class="fn-g-fonte">Vem de: ${esc(c.medida.de)}</p>` : ''}</div>` : '';
    const links = (c.links || []).length
      ? `<div class="fn-g-sec"><h3>Links</h3><div class="fn-g-links">${c.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.rot)}${icone('link')}</a>`).join('')}</div></div>` : '';
    const posts = Array.isArray(c.posts)
      ? `<div class="fn-g-sec"><h3>Posts</h3><p class="fn-g-nota">Clique num post pra mudar o estado dele: cinza não existe, verde aprovado, violeta agendado.</p>
          <div class="fn-g-posts">${c.posts.map((p, i) => `<button type="button" class="fn-g-post" data-post="${i}"><i class="${esc(p.e)}"></i><span>${esc(p.t)}</span><small>${esc(SITU_POST[p.e] || p.e)}</small></button>`).join('')}</div>
          <button type="button" class="btn sm bloco" data-novo-post>${icone('mais')}Pôr mais um post</button></div>` : '';
    const ofertas = c.tipo === 'oferta'
      ? `<div class="fn-g-sec"><h3>Que oferta é</h3><div class="fn-tipos-oferta">${Object.entries(OFERTAS).map(([k, r]) => `<button type="button" class="chip${c.oferta === k ? ' on' : ''}" data-oferta="${k}">${r}</button>`).join('')}</div><p class="fn-g-nota">${saidas(c) === 2 ? 'Duas saídas: a de cima é quem comprou, a de baixo quem não comprou. Puxe o downsell da de baixo.' : '"Outro" não é venda, então tem uma saída só.'}</p></div>` : '';
    const canais = c.tipo === 'fase' ? '' : `<div class="fn-g-sec"><h3>Ícone</h3><div class="fn-canais">${ORDEM_CANAIS.map((k) => `<button type="button" data-canal="${k}" aria-pressed="${c.canal === k}" title="${esc(nomeCanal(k))}" aria-label="${esc(nomeCanal(k))}">${marcaHtml(k)}</button>`).join('')}<button type="button" data-canal="" aria-pressed="${!c.canal}" title="Sem ícone" aria-label="Sem ícone">${icone('x')}</button></div></div>`;
    gaveta.innerHTML = `
      <div class="fn-g-cab">${marcaHtml(c.canal, c.tipo)}<span class="fn-c-tipo">${esc(t.nome)}${c.canal ? ` · ${esc(nomeCanal(c.canal))}` : ''}</span><button type="button" class="btn icone sm fantasma" data-fechar-g aria-label="Fechar">${icone('x')}</button></div>
      <div class="fn-g-corpo">
        <div>
          <textarea class="fn-livre fn-g-titulo" rows="1" data-campo="titulo" aria-label="Título do cartão">${esc(c.titulo)}</textarea>
          ${comQE
            ? `<div class="fn-g-qe"><label for="fn-quando">Quando</label><textarea id="fn-quando" class="fn-livre" rows="1" data-campo="quando" placeholder="O que acontece (ex.: a pessoa compra)">${esc(c.quando || '')}</textarea>
               <label for="fn-entao">Então</label><textarea id="fn-entao" class="fn-livre" rows="1" data-campo="entao" placeholder="O que o Hounder faz (ex.: mensagem de obrigado pra você aprovar)">${esc(c.entao || '')}</textarea></div>`
            : `<textarea class="fn-livre fn-g-linha" rows="1" data-campo="linha" aria-label="Linha de resumo" placeholder="Uma linha que explica o cartão">${esc(c.linha || '')}</textarea>`}
        </div>
        ${htmlVivo(c)}
        <div class="fn-g-par">
          ${c.tipo === 'fase' || (c.tipo === 'auto' && c.auto) ? '' : `<div><label class="fn-g-rot" for="fn-estado">Estado</label><select class="sel sm" id="fn-estado" data-campo="estado">${opcoes}</select></div>`}
          ${c.tipo === 'fase' && c.estagio ? '' : `<div><label class="fn-g-rot" for="fn-num">${c.tipo === 'fase' ? 'Quantos' : 'Número'}</label><input class="inp sm" id="fn-num" data-campo="num" value="${esc(c.num || '')}" placeholder="R$, %, 13 de 22"></div>`}
          ${c.tipo === 'fase' ? '' : `<div><label class="fn-g-rot" for="fn-data">Data</label><input class="inp sm" id="fn-data" data-campo="data" value="${esc(c.data || '')}" placeholder="dd/mm"></div>`}
        </div>
        ${ofertas}${med}${posts}
        <div class="fn-g-sec"><h3>O que é</h3><textarea class="fn-livre fn-g-detalhe" rows="2" data-campo="detalhe" aria-label="O que é" placeholder="Escreva o que acontece aqui">${esc(c.detalhe || '')}</textarea></div>
        <div class="fn-g-sec" data-sec-msgs><h3>Mensagens</h3>
          <p class="fn-g-nota">${mapa?.empresa_id ? 'O mesmo texto da ficha (aba Mensagens) e da pasta do cliente: mudou aqui, muda lá. Enviar mostra o texto exato e só manda depois do seu ok.' : 'Mapa da Horus: não tem cliente pra quem mandar.'}</p>
          ${msgs}${mapa?.empresa_id ? `<button type="button" class="btn sm bloco" data-nova-msg>${icone('mais')}Pôr uma mensagem neste cartão</button>` : ''}</div>
        ${links}${htmlTarefas(c)}${canais}
        ${c.fonte ? `<div class="fn-g-sec"><h3>De onde veio</h3><p class="fn-g-fonte">${esc(c.fonte)}</p></div>` : ''}
        <div class="fn-g-apagar" data-apagar><button type="button" class="btn sm perigo" data-apagar-1>${icone('lixo')}Apagar este cartão</button></div>
      </div>`;
    gaveta.hidden = false;
    gaveta.scrollTop = 0;
    $$('textarea', gaveta).forEach(ajustar);
    if (focoNoTitulo && !matchMedia('(pointer: coarse)').matches) { const ti = $('.fn-g-titulo', gaveta); ti.focus(); ti.select(); }
    if (irParaEnvio) {
      const ta = $('.msg-comb.rascunho [data-msg-texto]', gaveta);
      if (ta) { ta.scrollIntoView({ block: 'center' }); ta.focus(); }
    }
  }
  function atualizarVivoDaGaveta() {
    const c = cartao(aberto); const box = $('[data-vivo]', gaveta);
    if (!c || !box) return;
    const novo = document.createElement('div'); novo.innerHTML = htmlVivo(c);
    if (novo.firstElementChild) box.replaceWith(novo.firstElementChild);
  }
  gaveta.addEventListener('input', (e) => {
    const c = cartao(aberto);
    if (!c) return;
    const el = e.target;
    if (el.tagName === 'TEXTAREA') ajustar(el);
    const campo = el.dataset.campo;
    if (!campo) return;
    c[campo] = el.value;
    if (campo === 'estado') { if (c.estado !== 'espera') delete c.quem; }
    refrescarNo(c);
    if (campo === 'estado') { pintarLinhas(); desenharContagens(); }
    salvar();
  });
  gaveta.addEventListener('click', async (e) => {
    const c = cartao(aberto);
    const b = e.target.closest('button');
    if (!b || !c) return;
    const reabrir = () => { const st = gaveta.scrollTop; abrirGaveta(c.id); gaveta.scrollTop = st; };
    if (b.dataset.fecharG != null) return fecharGaveta();
    if (b.dataset.canal != null) { if (b.dataset.canal) c.canal = b.dataset.canal; else delete c.canal; refrescarNo(c); salvar(); return reabrir(); }
    if (b.dataset.oferta) {
      const antes = saidas(c);
      c.oferta = b.dataset.oferta;
      const depois = saidas(c), df = paraDf.get(c.id);
      if (depois > antes) editor.addNodeOutput(df);
      if (depois < antes) {
        ligacoes = ligacoes.filter(([x, , s = 1]) => !(x === c.id && s === 2));
        editor.removeNodeOutput(df, 'output_2');
      }
      refrescarNo(c); pintarLinhas(); salvar(); return reabrir();
    }
    if (b.dataset.post != null) {
      const p = c.posts[+b.dataset.post];
      p.e = ORDEM_POST[(ORDEM_POST.indexOf(p.e) + 1) % ORDEM_POST.length];
      refrescarNo(c); salvar(); reabrir();
      $(`[data-post="${b.dataset.post}"]`, gaveta)?.focus();
      return;
    }
    if (b.dataset.novoPost != null) { c.posts.push({ t: `Post ${c.posts.length + 1}`, e: 'falta' }); refrescarNo(c); salvar(); return reabrir(); }
    if (b.dataset.novaMsg != null) {
      try {
        const m = await novaMensagem({ empresa_id: mapa.empresa_id, funil_id: mapa.id, cartao: c.id, ordem: msgsDe(c).length + 1, rotulo: `Mensagem ${msgsDe(c).length + 1}` });
        vivo.msgs.push(m);
      } catch (err) { toast(erroAmigavel(err), 'erro'); return; }
      refrescarNo(c); reabrir();
      const tas = $$('[data-msg-texto]', gaveta); tas[tas.length - 1]?.focus();
      return;
    }
    if (b.dataset.apagar1 != null) {
      $('[data-apagar]', gaveta).innerHTML = '<span>Apagar mesmo?</span><button type="button" class="btn sm perigo" data-apagar-2>Sim, apagar</button><button type="button" class="btn sm" data-apagar-0>Não</button>';
      return;
    }
    if (b.dataset.apagar0 != null) { $('[data-apagar]', gaveta).innerHTML = `<button type="button" class="btn sm perigo" data-apagar-1>${icone('lixo')}Apagar este cartão</button>`; return; }
    if (b.dataset.apagar2 != null) editor.removeNodeId(`node-${paraDf.get(c.id)}`);
  });

  /* ------------------------------ mandar a mensagem do cartão ------------------------------
     O texto mora em mensagens_combinadas (mensagens.js). Mandou a última que faltava num cartão de mensagem: o cartão
     vira Feito (verde) e a linha pro próximo passo fica cheia. É o "avançar" que o Marcelo pediu em 16/11. */
  function avancarSePronto(c) {
    if (!c || c.tipo !== 'msg' || c.estado === 'feito') return;
    const ms = msgsDe(c).filter((m) => m.status !== 'substituida');
    if (!ms.length || ms.some(pendente)) return;
    c.estado = 'feito';
    refrescarNo(c); pintarLinhas(); desenharContagens(); salvar();
    toast(`"${c.titulo}" ficou feito. O próximo passo do mapa já pode andar.`);
  }
  function aoMudarMsg(m, oQue) {
    const c = cartao(m.cartao);
    if (!c) return;
    refrescarNo(c);
    if (oQue === 'enviada' || oQue === 'status') {
      avancarSePronto(c);
      if (aberto === c.id) { const st = gaveta.scrollTop; abrirGaveta(c.id); gaveta.scrollTop = st; }
    }
  }
  ligarEdicao(gaveta, () => (aberto ? msgsDe(cartao(aberto)) : []), aoMudarMsg);
  async function mandarDoCartao(id) {
    const m = vivo.msgs.find((x) => x.id === id);
    if (m && await enviarMensagem(m)) aoMudarMsg(m, 'enviada');
  }

  /* ------------------------------ novo mapa, renomear, arquivar ------------------------------ */
  function novoMapa(empresaId = '') {
    const elegiveis = estado.empresas.filter((e) => !e.arquivado && (['cliente', 'interno'].includes(e.relacao) || ['proposta', 'negociacao'].includes(e.estagio)))
      .sort((a, b) => a.nome.localeCompare(b.nome));
    const m = modal({
      titulo: 'Novo mapa', subtitulo: 'Um mapa por cliente, e quantos funis você quiser.', icone: 'quadros',
      corpo: `<div class="campo"><label for="fn-para">Pra quem</label><select class="sel" id="fn-para"><option value="">A Horus (sem cliente)</option>${elegiveis.map((e) => `<option value="${e.id}"${e.id === empresaId ? ' selected' : ''}>${esc(e.nome)}</option>`).join('')}</select></div>
        <div class="campo"><span class="lbl">Começar de</span><div class="fn-modelos">${Object.entries(MODELOS).map(([k, md], i) => `<label><input type="radio" name="fn-modelo" value="${k}"${(empresaId ? k === 'cliente' : i === 2) ? ' checked' : ''}><span><b>${esc(md.rotulo)}</b><small>${esc(md.sub)}</small></span></label>`).join('')}</div></div>
        <div class="campo"><label for="fn-nomemapa">Nome</label><input class="inp" id="fn-nomemapa" placeholder="Ex.: Funil do Instagram"></div>`,
      pe: `<button class="btn" data-fechar>Cancelar</button><button class="btn prim" data-criar-mapa>${icone('mais')}Criar o mapa</button>`,
    });
    const nomeIn = $('#fn-nomemapa', m.el), paraSel = $('#fn-para', m.el);
    const sugerir = () => {
      const e = estado.empresas.find((x) => x.id === paraSel.value);
      const mod = $('input[name="fn-modelo"]:checked', m.el)?.value;
      if (!nomeIn.dataset.mexeu) nomeIn.value = mod === 'vendas' ? `Funil de vendas${e ? ` · ${e.nome}` : ''}` : (e?.nome || 'Mapa da Horus');
    };
    nomeIn.oninput = () => { nomeIn.dataset.mexeu = '1'; };
    paraSel.onchange = sugerir; $$('input[name="fn-modelo"]', m.el).forEach((r) => { r.onchange = sugerir; });
    sugerir();
    $('[data-criar-mapa]', m.el).onclick = async () => {
      const mod = $('input[name="fn-modelo"]:checked', m.el)?.value || 'livre';
      const md = structuredClone(MODELOS[mod]);
      const linha = { empresa_id: paraSel.value || null, nome: nomeIn.value.trim() || 'Mapa novo', modelo: mod, faixas: md.faixas, cartoes: md.cartoes, ligacoes: md.ligacoes, ordem: paraSel.value ? 1 : 10, atualizado_por: quem() };
      const { data, error } = await sb.from('funis').insert(linha).select().single();
      if (error) { toast(erroAmigavel(error), 'erro'); return; }
      m.fechar();
      mapas.push(data);
      montar(data);
      toast('Mapa criado.');
    };
  }
  async function menuMapa(btn) {
    if (!mapa) return;
    const e = empresaDoMapa();
    menu(btn, [
      { icone: 'editar', rotulo: 'Renomear o mapa', fn: async () => {
        const novo = await perguntar('Renomear o mapa', { valor: mapa.nome, rotulo: 'Salvar' });
        if (!novo?.trim()) return;
        const { error } = await sb.from('funis').update({ nome: novo.trim(), atualizado_por: quem() }).eq('id', mapa.id);
        if (error) { toast(erroAmigavel(error), 'erro'); return; }
        mapa.nome = novo.trim(); desenharCab(); desenharContas();
      } },
      ...(e ? [{ icone: 'predio', rotulo: `Abrir a ficha de ${e.nome}`, fn: async () => (await import('../ficha.js')).abrirFicha(e.id) }] : []),
      '-',
      { icone: 'lixo', rotulo: 'Arquivar este mapa', perigo: true, fn: async () => {
        if (!(await confirmar('Arquivar este mapa?', 'Ele sai da lista. Nada se apaga: dá pra trazer de volta pelo banco.', { rotulo: 'Arquivar', perigo: true }))) return;
        if (tSalvar) await salvarAgora();
        const { error } = await sb.from('funis').update({ arquivado: true, atualizado_por: quem() }).eq('id', mapa.id);
        if (error) { toast(erroAmigavel(error), 'erro'); return; }
        mapas = mapas.filter((x) => x.id !== mapa.id);
        montar(mapas[0] || null);
        if (!mapas.length) mostrarVazio();
      } },
    ]);
  }
  function mostrarVazio() {
    desenharCab(); desenharContas();
    marcaSalvo('');
  }

  /* ------------------------------ eventos do canvas ------------------------------ */
  editor = new window.Drawflow(canvas);
  editor.reroute = false;
  editor.zoom_min = 0.25; editor.zoom_max = 1.4; editor.zoom_value = 0.1;
  editor.start();
  editor.on('nodeMoved', (id) => {
    const c = cartao(paraCartao.get(String(id)));
    const n = editor.getNodeFromId(id);
    if (c && n && (Math.round(n.pos_x) !== c.x || Math.round(n.pos_y) !== c.y)) { c.x = Math.round(n.pos_x); c.y = Math.round(n.pos_y); salvar(); }
  });
  editor.on('connectionCreated', ({ output_id, input_id, output_class }) => {
    if (carregando) return;
    const a = paraCartao.get(String(output_id)), b = paraCartao.get(String(input_id));
    const s = Number(String(output_class).replace('output_', '')) || 1;
    if (!a || !b || ligacoes.some(([x, y, z = 1]) => x === a && y === b && z === s)) return;
    ligacoes.push(s === 1 ? [a, b] : [a, b, s]);
    pintarLinhas(); salvar();
  });
  editor.on('connectionRemoved', ({ output_id, input_id, output_class }) => {
    if (carregando) return;
    const a = paraCartao.get(String(output_id)), b = paraCartao.get(String(input_id));
    const s = Number(String(output_class).replace('output_', '')) || 1;
    ligacoes = ligacoes.filter(([x, y, z = 1]) => !(x === a && y === b && z === s));
    $('[data-acao-linha]', v).hidden = true;
    salvar();
  });
  editor.on('nodeRemoved', (id) => {
    if (carregando) return;
    const cid = paraCartao.get(String(id));
    cartoes = cartoes.filter((c) => c.id !== cid);
    ligacoes = ligacoes.filter(([x, y]) => x !== cid && y !== cid);
    paraCartao.delete(String(id)); paraDf.delete(cid);
    if (aberto === cid) fecharGaveta();
    desenharContagens(); salvar();
  });
  editor.on('zoom', aoZoom);
  editor.on('connectionSelected', () => { $('[data-acao-linha]', v).hidden = false; });
  editor.on('connectionUnselected', () => { $('[data-acao-linha]', v).hidden = true; });

  // Cartão só se apaga pela gaveta, em dois cliques: a tecla Delete do desenhista fica desligada (dado real, 16/11)
  palco.addEventListener('keydown', (e) => {
    if ((e.key === 'Delete' || e.key === 'Backspace') && !(e.target instanceof Element && e.target.closest('input, textarea, select, [contenteditable]'))) e.stopPropagation();
  }, true);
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
    const verde = alvo.closest('[data-enviar-direto]');
    if (no && verde) { mandarDoCartao(verde.dataset.enviarDireto); return; }
    if (no) abrirGaveta(paraCartao.get(no.id.replace('node-', '')), { irParaEnvio: !!alvo.closest('[data-editar-msg]') });
    else if (!alvo.closest('.main-path')) fecharGaveta();
  }, true);
  canvas.addEventListener('keydown', (e) => {
    const no = e.target instanceof Element ? e.target.closest('.drawflow-node') : null;
    if (no && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); abrirGaveta(paraCartao.get(no.id.replace('node-', ''))); }
  });
  // Roda do mouse anda pelo mapa; Ctrl + roda aproxima (é o do Drawflow)
  canvas.addEventListener('wheel', (e) => {
    if (e.ctrlKey) return;
    e.preventDefault();
    aplicarCamera(editor.zoom, editor.canvas_x - e.deltaX, editor.canvas_y - e.deltaY);
  }, { passive: false });

  /* ------------------------------ botões ------------------------------ */
  v.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.mapa) return abrirMapa(b.dataset.mapa);
    if (b.dataset.criar) return novoMapa(b.dataset.criar);
    if (b.dataset.novoMapa != null) return novoMapa();
    if (b.dataset.menuMapa != null) return menuMapa(b);
    if (b.dataset.z === '+') return editor.zoom_in();
    if (b.dataset.z === '-') return editor.zoom_out();
    if (b.dataset.z === 'tudo') return verTudo();
    if (b.dataset.apagarLinha != null) return editor.removeConnection();
    if (b.dataset.dicaOk != null) { $('[data-dica]', v).hidden = true; requestAnimationFrame(abrirLegivel); try { localStorage.setItem('hounder-funis-dica', '1'); } catch { /* sem armazenamento */ } return; }
    if (b.dataset.novo) {
      if (!mapa) { novoMapa(); return; }
      const tipo = b.dataset.novo, t = TIPOS[tipo], p = noCentro();
      const c = { id: `n${Date.now().toString(36)}`, tipo, estado: t.padrao, titulo: t.novo, x: Math.round(p.x - 124), y: Math.round(p.y - 70) };
      if (t.canal) c.canal = t.canal;
      if (tipo === 'auto') { c.quando = ''; c.entao = ''; } else c.linha = '';
      if (tipo === 'oferta') c.oferta = 'upsell';
      if (tipo === 'conteudo') c.posts = [1, 2, 3, 4].map((n) => ({ t: `Post ${n}`, e: 'falta' }));
      cartoes.push(c);
      porNoCanvas(c);
      desenharContagens(); salvar();
      abrirGaveta(c.id, { focoNoTitulo: true });
    }
  });
  const esc_ = (e) => { if (e.key === 'Escape' && aberto && !document.querySelector('.modal.on')) fecharGaveta(); };
  document.addEventListener('keydown', esc_);
  limpezas.push(() => document.removeEventListener('keydown', esc_));

  /* ------------------------------ carga ------------------------------ */
  try {
    const { data, error } = await sb.from('funis').select('*').eq('arquivado', false).order('ordem').order('criado_em');
    if (error) throw error;
    mapas = data || [];
    await carregarTudoVivo();
  } catch (e) {
    $('.fn-conta', v).innerHTML = `<div class="vazio">${icone('alerta')}<b>Os mapas não carregaram</b><span>${esc(erroAmigavel(e))}</span></div>`;
    return () => limpezas.forEach((f) => f());
  }
  let viuDica = false;
  try { viuDica = localStorage.getItem('hounder-funis-dica') === '1'; } catch { /* sem armazenamento */ }
  $('[data-dica]', v).hidden = viuDica;
  let ultimo = null;
  try { ultimo = localStorage.getItem('hounder-funis-mapa'); } catch { /* sem armazenamento */ }
  // Veio da tela Clientes (#/funis?empresa=): abre o mapa do cliente; sem mapa, já oferece criar com ele escolhido
  const doCliente = params.empresa ? mapas.find((m) => m.empresa_id === params.empresa) : null;
  const pedido = params.mapa || doCliente?.id || ultimo;
  const inicial = mapas.find((m) => m.id === pedido) || mapas[0] || null;
  if (inicial) montar(inicial); else mostrarVazio();
  if (params.empresa && !doCliente) novoMapa(params.empresa);

  /* ------------------------------ tempo real ------------------------------ */
  const reVivo = debounce(async () => { if (!v.isConnected) return; const a = await carregarVivo(); vivo.rotinas = a.rotinas; vivo.jobs = a.jobs; refrescarTodos(); }, 600);
  const reTarefas = debounce(async () => { if (!v.isConnected) return; await carregarTarefas(); refrescarTodos(); }, 800);
  const reAprovar = debounce(async () => { if (!v.isConnected) return; await carregarAprovar(); refrescarTodos(); }, 800);
  const reTela = debounce(() => { if (v.isConnected) refrescarTodos(); }, 600);
  const reMsgs = debounce(async () => {
    if (!v.isConnected) return;
    await carregarMsgs(); refrescarTodos();
    // Gaveta aberta: redesenha as mensagens, menos quando você está digitando numa delas
    const digitando = document.activeElement?.matches?.('[data-msg-texto]') && gaveta.contains(document.activeElement);
    if (aberto && !digitando) { const st = gaveta.scrollTop; abrirGaveta(aberto); gaveta.scrollTop = st; }
  }, 700);
  const reFunis = debounce(async (p) => {
    if (!v.isConnected) return;
    const linha = p?.new;
    if (!linha?.id) return;
    const i = mapas.findIndex((m) => m.id === linha.id);
    if (linha.arquivado) { if (i >= 0) mapas.splice(i, 1); desenharContas(); return; }
    if (i < 0) { mapas.push(linha); desenharContas(); return; }
    const meu = Date.now() - ultimoSalvoEm < 4000 || salvando;
    mapas[i] = linha;
    // Mudou em outro lugar (outra aba, o Claude pelo chat): o mapa aberto acompanha, sem perder o que está sendo mexido aqui
    if (linha.id === mapa?.id && !meu && !tSalvar && !aberto) montar(linha, { manterCamera: true });
    else desenharContas();
  }, 500);
  limpezas.push(
    ouvir('jobs', reVivo), ouvir('social_rotinas', reVivo), ouvir('farejador_status', reTela), ouvir('config', reTela),
    ouvir('tarefas', reTarefas), ouvir('disparos', reAprovar), ouvir('empresas', reTela), ouvir('funis', reFunis),
    ouvir('mensagens_combinadas', reMsgs),
  );
  // O Farejador some sem avisar (PC desligado): de minuto em minuto o "ligada" vira "parada" se ele parou de bater
  const relogio = setInterval(() => { if (v.isConnected) refrescarTodos(); }, 60000);
  limpezas.push(() => clearInterval(relogio));

  return () => {
    if (tSalvar) salvarAgora();
    limpezas.forEach((f) => { try { f(); } catch { /* segue */ } });
  };
}
