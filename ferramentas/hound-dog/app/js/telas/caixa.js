/* =============================================================================
   HOUNDER — Caixa do WhatsApp (15/11/2026, pedido do Marcelo: "Quero juntar os
   disparos com aba whatsapp e mesa de agentes. Num lugar só.").
   Uma lista de leads à esquerda (Sua vez, Agendadas, Com o lead) e, à direita,
   a conversa com a próxima mensagem pronta no lugar onde ela entra: aprovar,
   editar, agendar ou rejeitar ali mesmo, venha ela do Disparos ou do agente.
   Tudo continua sendo linha da tabela `disparos`, com a mesma trava de status
   da Fila (telas/disparos.js) e da Mesa (telas/agentes.js): nada sai duas vezes.
   Regras que não mudam: nada sai sem o clique dele, no máximo 10 por dia, de 4 a
   7 minutos entre uma primeira mensagem e outra, só na janela comercial, e o
   corpo (passo 2) só sai depois que o lead respondeu.
   ============================================================================= */
import { sb, estado, ouvir, farejadorOnline, quem, criarJob, agenteNaMesa } from '../sb.js';
import { $, $$, esc, toast, confirmar, erroAmigavel, botaoCarregando, telefoneBonito, relativo, dataHora, hora, vazio, esqueleto, debounce, iniciais, linkWhats, modal, menu, copiar } from '../ui.js';
import { icone, sparkClaude } from '../icones.js';
import { revisar, pareceAutoResposta } from '../revisor.js';
import { detectarObjecoes } from '../copiloto.js';
import { abrirFicha, seloEstagio } from '../ficha.js';
import { moverEstagio } from '../acoes.js';

const LIMITE_DIA = 10;
// Mesma janela do Farejador (farejador/disparos.mjs): seg a sex 8h30 às 18h, sábado 9h às 12h, horário da Bahia
const JANELA = { 1: [8.5, 18], 2: [8.5, 18], 3: [8.5, 18], 4: [8.5, 18], 5: [8.5, 18], 6: [9, 12] };
function naJanela(t) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Bahia', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date(t)).map((x) => [x.type, x.value]));
  const dia = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[p.weekday];
  const h = Number(p.hour) + Number(p.minute) / 60;
  return !!JANELA[dia] && h >= JANELA[dia][0] && h < JANELA[dia][1];
}
function proximaAbertura(t) {
  const x = new Date(Math.ceil(new Date(t).getTime() / 900000) * 900000);
  for (let i = 0; i < 8 * 96; i++, x.setTime(x.getTime() + 900000)) if (naJanela(x)) return x;
  return null;
}
const diaBahia = (d) => new Date(d).toLocaleDateString('en-CA', { timeZone: 'America/Bahia' });
const hojeBahia = () => diaBahia(new Date());
function quando(d) {
  const h = new Date(d).toLocaleTimeString('pt-BR', { timeZone: 'America/Bahia', hour: '2-digit', minute: '2-digit' });
  return diaBahia(d) === hojeBahia() ? `hoje às ${h}` : `${new Date(d).toLocaleDateString('pt-BR', { timeZone: 'America/Bahia', weekday: 'short', day: '2-digit', month: '2-digit' }).replace('.', '')} às ${h}`;
}
const umaLinha = (t) => String(t || '').trim().replace(/\s*\n+\s*/g, ' ');
const TIPO = { abertura: 'Primeira mensagem', corpo: 'Corpo', resposta: 'Resposta', followup: 'Follow-up' };
const tipoDe = (d) => d.tipo || ((d.passo || 1) > 1 ? 'corpo' : 'abertura');
const VIVOS = ['rascunho', 'aprovado', 'agendado', 'enviando', 'erro'];
const NO_AR = ['aprovado', 'agendado', 'enviando'];

export default async function caixa(v, { params = {} } = {}) {
  let selecionado = params.lead || null; // empresa_id
  const convPedida = params.conv || null;
  let filtro = 'todas', busca = '';
  let disp = [], convs = [], agentes = [], esps = [], entradas = new Map(), leads = [];
  let msgsAbertas = [], novidade = false;
  const limpezas = [];

  v.className = 'vista cheia';
  v.innerHTML = `
    <div class="cab"><div class="tt"><h1>WhatsApp</h1><p>Conversas e mensagens num lugar só: quem vai receber mensagem fica em destaque, e a mensagem aparece do jeito que chega no WhatsApp. Nada sai sem o seu clique.</p></div>
      <div class="acoes" data-conexao></div></div>
    <div data-banner></div>
    <div class="inbox caixa">
      <aside class="inbox-lista card pad-0">
        <div class="inbox-topo"><div class="busca">${icone('busca')}<input class="inp sm" data-busca placeholder="Buscar nome, telefone ou mensagem…"></div>
          <div class="chips mt-8" data-filtros>${[['todas', 'Todas'], ['vez', 'Sua vez'], ['nao_lidas', 'Não lidas'], ['arquivadas', 'Arquivadas']].map(([k, r]) => `<button class="chip ${k === filtro ? 'on' : ''}" data-f="${k}">${r}</button>`).join('')}</div></div>
        <div class="inbox-itens" data-itens>${esqueleto(6, 40)}</div>
      </aside>
      <section class="inbox-conversa card pad-0" data-painel>${vazio('whatsapp', 'Escolha um lead', 'A conversa e a próxima mensagem pronta aparecem aqui.')}</section>
    </div>`;

  /* ------------------------------ dados ------------------------------ */
  const empDe = (id) => estado.empresas.find((e) => e.id === id) || null;
  const nomeDe = (id, c) => empDe(id)?.nome || c?.nome || telefoneBonito(c?.telefone) || 'Lead';
  const convDe = (id) => convs.find((c) => c.empresa_id === id) || null;
  const agDe = (id) => agentes.find((a) => a.empresa_id === id) || null;
  const espDe = (a) => (a ? esps.find((e) => e.id === a.especialista_id) || null : null);
  const pendentes = (id) => disp.filter((d) => d.empresa_id === id && d.status === 'rascunho')
    .sort((x, y) => (x.passo || 1) - (y.passo || 1) || String(x.variante || 'A').localeCompare(y.variante || 'A'));
  const noAr = (id) => disp.filter((d) => d.empresa_id === id && NO_AR.includes(d.status))
    .sort((x, y) => new Date(x.agendado_para || x.criado_em) - new Date(y.agendado_para || y.criado_em));
  const comErro = (id) => disp.filter((d) => d.empresa_id === id && d.status === 'erro' && Date.now() - new Date(d.criado_em) < 7 * 864e5);

  async function carregar() {
    if (!v.isConnected) return;
    const arquivadas = filtro === 'arquivadas';
    const [d, c, a, e] = await Promise.all([
      sb.from('disparos').select('*').neq('status', 'cancelado').order('criado_em', { ascending: true }).limit(800),
      // Só conversa ligada a uma ficha (regra de 30/09): o banco já recusa as outras, o filtro aqui é a segunda trava
      sb.from('whatsapp_conversas').select('*').not('empresa_id', 'is', null).eq('arquivada', arquivadas).order('ultima_em', { ascending: false, nullsFirst: false }).limit(400),
      sb.from('agentes').select('*').eq('status', 'ativo'),
      sb.from('especialistas').select('id,nome'),
    ]);
    if (d.error || c.error) { $('[data-itens]', v).innerHTML = vazio('alerta', 'Não carregou', erroAmigavel(d.error || c.error)); return; }
    disp = d.data || []; convs = c.data || []; esps = e.data || [];
    agentes = (a.data || []).filter(agenteNaMesa);
    // Quando o lead respondeu por último (gente, não a saudação automática): libera o passo 2 e diz de quem é a vez
    entradas = new Map();
    const comCorpo = new Set(disp.filter((x) => (x.passo || 1) > 1 && ['rascunho', 'aprovado'].includes(x.status)).map((x) => x.empresa_id));
    const ids = convs.filter((x) => comCorpo.has(x.empresa_id)).map((x) => x.id);
    if (ids.length) {
      const { data: ms } = await sb.from('whatsapp_mensagens').select('conversa_id,momento,texto').in('conversa_id', ids).eq('direcao', 'in').order('momento', { ascending: false }).limit(600);
      for (const m of (ms || []).filter((x) => x.texto && !pareceAutoResposta(x.texto))) {
        const emp = convs.find((x) => x.id === m.conversa_id)?.empresa_id;
        if (emp && !entradas.has(emp)) entradas.set(emp, m.momento);
      }
    }
    montarLeads();
    desenharLista();
    if (!selecionado && convPedida) selecionado = convs.find((x) => x.id === convPedida)?.empresa_id || null;
    if (selecionado) { if (editando()) avisarNovidade(); else abrir(selecionado, { manterRolagem: true }); }
    else if (innerWidth > 900 && leadsFiltrados()[0]) abrir(leadsFiltrados()[0].id);
  }

  /* Passo 2 em diante só sai se o lead respondeu depois do passo anterior. Follow-up não trava. */
  function liberado(d) {
    if ((d.passo || 1) < 2 || tipoDe(d) === 'followup') return true;
    const ant = disp.filter((x) => x.empresa_id === d.empresa_id && x.passo === d.passo - 1 && x.status === 'enviado').pop();
    const entrou = entradas.get(d.empresa_id);
    if (ant) return !!ant.respondeu || (!!entrou && new Date(entrou) > new Date(ant.enviado_em));
    return !!entrou;
  }
  /* Rascunho que espera o Marcelo agora: abertura e follow-up sempre; corpo só depois da resposta */
  const acionavel = (d) => d.status === 'rascunho' && (tipoDe(d) !== 'corpo' || liberado(d) || !!d.sugerido_para);

  /* Em que grupo da lista o lead fica (16/11/2026, pedido do Marcelo: os que vamos disparar destacados, follow-up com
     outra cor, os da mesma categoria agrupados). Um grupo por lead; `acao` = precisa do seu clique (conta no menu). */
  function situacao(id) {
    const c = convDe(id), ag = agDe(id);
    const prontas = pendentes(id).filter(acionavel);
    // Falou por último (não a saudação automática) há menos de 7 dias, ou tem mensagem não lida. Conversa tirada do
    // resumo do dia (silenciada) não chama. A mesma regra do contador do menu (app.js).
    const leadFalou = c && !c.silenciada && (c.nao_lidas > 0 || (c.ultima_direcao === 'in' && !pareceAutoResposta(c.ultima_mensagem || '') && Date.now() - new Date(c.ultima_em) < 7 * 864e5));
    // Corpo de quem respondeu há mais de 7 dias não é mais "mande em até 1 hora": fica aprovável, mas sai da sua vez
    // (a mesma régua de 7 dias do contador do menu; Spaço Saúde, resposta de outubro, 15/11)
    const entrou = entradas.get(id);
    const velho = (d) => tipoDe(d) === 'corpo' && !d.sugerido_para && !(entrou && Date.now() - new Date(entrou) < 7 * 864e5);
    const tipos = prontas.map(tipoDe);
    if (comErro(id).length) return { grupo: 'falhou', motivo: ['vermelho', 'Não saiu: revise e aprove de novo'], acao: true };
    if (leadFalou) return { grupo: 'respondeu', motivo: ['verde', prontas.length ? 'Respondeu: a resposta está pronta' : 'Respondeu: sua vez'], acao: true, urgente: true };
    if (prontas.some((d) => ['corpo', 'resposta'].includes(tipoDe(d)) && !velho(d))) return { grupo: 'respondeu', motivo: ['verde', 'Respondeu: aprovar a resposta'], acao: true };
    if (ag?.recomendacao) return { grupo: 'agente', motivo: ['laranja', 'O agente recomenda parar'], acao: true };
    if (ag?.fase === 'precisa_voce' && ag.precisa_de_voce && !prontas.length) return { grupo: 'agente', motivo: ['laranja', 'O agente precisa de você'], acao: true };
    if (tipos.includes('abertura')) return { grupo: 'disparar', motivo: ['laranja', 'Primeira mensagem pronta'], acao: true };
    if (tipos.includes('followup')) return { grupo: 'followup', motivo: ['violeta', prontas[0].sugerido_para ? `Follow-up pra aprovar · ${quando(prontas[0].sugerido_para)}` : 'Follow-up pra aprovar'], acao: true };
    const fila = noAr(id);
    const fu = fila.find((d) => tipoDe(d) === 'followup');
    if (fu) return { grupo: 'followup', motivo: ['violeta', fu.agendado_para ? `Follow-up agendado · sai ${quando(fu.agendado_para)}` : 'Follow-up aprovado, sem horário'], agendado: true };
    if (fila.length) return { grupo: 'agendadas', motivo: ['azul', fila[0].agendado_para ? `Sai ${quando(fila[0].agendado_para)}` : 'Aprovada, sem horário'] };
    if (prontas.length && prontas.every(velho)) return { grupo: 'esperando', motivo: ['cinza', `Corpo pronto: ele respondeu ${entrou ? relativo(entrou) : 'há tempo'}`] };
    // Você falou por último e ele sumiu há 3 dias ou mais, sem follow-up preparado: é a hora de pensar no follow-up
    const dias = c?.ultima_em ? Math.floor((Date.now() - new Date(c.ultima_em)) / 864e5) : 0;
    if (c && c.ultima_direcao === 'out' && dias >= 3 && !pendentes(id).length && empDe(id)?.relacao !== 'cliente') {
      return { grupo: 'silencio', motivo: ['amarelo', `Calado há ${dias} dias`] };
    }
    const quieto = pendentes(id).length;
    if (quieto || c?.ultima_direcao === 'out') return { grupo: 'esperando', motivo: ['cinza', quieto ? 'Corpo pronto: sai quando ele responder' : 'Você falou por último'] };
    return { grupo: 'conversas', motivo: ['cinza', c ? 'Conversa' : 'Sem conversa ainda'] };
  }
  /* A ordem dos grupos na lista: o que pede você primeiro, o que já está andando depois */
  const GRUPOS = [
    ['respondeu', 'Responderam: sua vez', 'verde'], ['falhou', 'Não saiu', 'vermelho'], ['agente', 'O agente chama', 'laranja'],
    ['disparar', 'Para disparar', 'laranja'], ['followup', 'Follow-up', 'violeta'], ['agendadas', 'Agendadas', 'azul'],
    ['silencio', 'Calados há dias', 'amarelo'], ['esperando', 'Esperando o lead', 'cinza'], ['conversas', 'Outras conversas', 'cinza'],
  ];
  const ORDEM_GRUPO = Object.fromEntries(GRUPOS.map(([k], i) => [k, i]));
  let fechados = new Set();
  try { fechados = new Set(JSON.parse(localStorage.getItem('hounder-caixa-fechados') || '[]')); } catch { /* sem armazenamento */ }

  function montarLeads() {
    const ids = new Set([
      ...disp.filter((d) => VIVOS.includes(d.status) && (d.status !== 'erro' || Date.now() - new Date(d.criado_em) < 7 * 864e5)).map((d) => d.empresa_id),
      ...convs.map((c) => c.empresa_id),
      ...agentes.map((a) => a.empresa_id),
    ]);
    if (filtro === 'arquivadas') { ids.clear(); convs.forEach((c) => ids.add(c.empresa_id)); }
    // Lead perdido sai da Caixa, a não ser que escreva de novo (limpeza de 15/11: o follow-up da Harmony aparecia como sua vez)
    leads = [...ids].filter(Boolean).filter((id) => empDe(id)?.estagio !== 'perdido' || convDe(id)?.nao_lidas > 0).map((id) => {
      const c = convDe(id), s = situacao(id);
      const ultimo = Math.max(c?.ultima_em ? new Date(c.ultima_em).getTime() : 0, ...disp.filter((d) => d.empresa_id === id && VIVOS.includes(d.status)).map((d) => new Date(d.agendado_para || d.sugerido_para || d.criado_em).getTime()));
      return { id, c, s, ultimo, nome: nomeDe(id, c) };
    });
    // Agendadas e follow-up agendado: o que sai primeiro em cima. O resto: o mais recente em cima.
    const proxSaida = (id) => Math.min(...noAr(id).map((d) => new Date(d.agendado_para || d.criado_em).getTime()), Infinity);
    leads.sort((x, y) => ORDEM_GRUPO[x.s.grupo] - ORDEM_GRUPO[y.s.grupo] || (y.s.urgente ? 1 : 0) - (x.s.urgente ? 1 : 0)
      || (['agendadas', 'followup'].includes(x.s.grupo) && x.s.agendado !== y.s.agendado ? (x.s.agendado ? 1 : -1) : 0)
      || (x.s.grupo === 'agendadas' || (x.s.agendado && y.s.agendado) ? proxSaida(x.id) - proxSaida(y.id) : y.ultimo - x.ultimo));
    const vez = leads.filter((l) => l.s.acao).map((l) => l.id);
    window.dispatchEvent(new CustomEvent('hounder:contador', { detail: { rota: 'caixa', n: vez.length, ids: vez } }));
  }

  function leadsFiltrados() {
    const t = busca.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    return leads.filter((l) => {
      if (filtro === 'vez' && !l.s.acao) return false;
      if (filtro === 'nao_lidas' && !l.c?.nao_lidas) return false;
      if (t && !`${l.nome} ${l.c?.telefone || ''} ${l.c?.ultima_mensagem || ''}`.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().includes(t)) return false;
      return true;
    });
  }

  /* ------------------------------ lista ------------------------------ */
  function avatar(id, nome, cls = 'sm') {
    let h = 0; for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) % 360;
    return `<span class="avatar ${cls}" style="background:hsl(${h} 70% 62%);color:#14110d">${esc(iniciais(nome))}</span>`;
  }
  function itemLista(l) {
    const { c, s } = l, ag = agDe(l.id);
    const quandoTxt = l.ultimo ? (Date.now() - l.ultimo < 864e5 && l.ultimo <= Date.now() ? hora(new Date(l.ultimo)) : new Date(l.ultimo).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })) : '';
    // Quem vai receber mensagem mostra a mensagem que vai sair; o resto mostra a última da conversa
    const vaiSair = ['disparar', 'followup', 'agendadas'].includes(s.grupo) ? (pendentes(l.id).filter(acionavel)[0] || noAr(l.id)[0]) : null;
    const prev = vaiSair ? `Vai sair: ${vaiSair.texto}` : c?.ultima_mensagem ? `${c.ultima_direcao === 'out' ? 'Você: ' : ''}${c.ultima_mensagem}` : (pendentes(l.id)[0]?.texto || noAr(l.id)[0]?.texto || '');
    return `<button class="conv-item cat-${s.grupo}${s.agendado ? ' agendado' : ''} ${l.id === selecionado ? 'on' : ''}" data-lead="${l.id}">
      ${avatar(l.id, l.nome)}
      <span class="grow" style="min-width:0"><span class="row gap-6"><b class="ellipsis">${esc(l.nome)}</b>${c?.nao_lidas ? '<span class="ponto on"></span>' : ''}<small class="dim right nowrap">${quandoTxt}</small></span>
        <span class="row wrap gap-4 mt-4"><span class="selo ${s.motivo[0]} mini">${esc(s.motivo[1])}</span>${ag ? `<span class="selo cinza mini">${icone('robo')}${esc(espDe(ag)?.nome || 'agente')}</span>` : ''}</span>
        <span class="conv-prev ellipsis">${esc(prev)}</span></span>
      ${c?.nao_lidas ? `<span class="badge verde">${c.nao_lidas}</span>` : ''}</button>`;
  }
  function desenharLista() {
    const box = $('[data-itens]', v);
    const lst = leadsFiltrados();
    if (!lst.length) {
      box.innerHTML = vazio('whatsapp', leads.length ? 'Nada neste filtro' : 'Nada por aqui ainda', leads.length ? 'Troque o filtro.' : 'Quando um lead tiver mensagem pronta ou conversa no WhatsApp, ele aparece aqui.');
      return;
    }
    if (filtro === 'arquivadas') { box.innerHTML = lst.map(itemLista).join(''); return; }
    // Um grupo por categoria, que abre e fecha (o que você fechou fica fechado neste navegador)
    box.innerHTML = GRUPOS.map(([k, titulo, cor]) => {
      const doGrupo = lst.filter((l) => l.s.grupo === k);
      if (!doGrupo.length) return '';
      const fechado = fechados.has(k) && !doGrupo.some((l) => l.id === selecionado);
      return `<div class="caixa-grupo-bloco cat-${k}">
        <button type="button" class="caixa-grupo" data-grupo="${k}" aria-expanded="${!fechado}"><span class="caixa-grupo-ponto ${cor}"></span><span class="grow">${titulo}</span><span class="caixa-grupo-n">${doGrupo.length}</span>${icone(fechado ? 'chevd' : 'chevb')}</button>
        ${fechado ? '' : doGrupo.map(itemLista).join('')}</div>`;
    }).join('');
  }

  /* ------------------------------ painel do lead ------------------------------ */
  function bolha(m) {
    const st = { fila: 'relogio', enviando: 'relogio', enviada: 'check', entregue: 'check', lida: 'checkc', erro: 'alerta' }[m.status];
    return `<div class="bolha ${m.direcao}" data-msg="${m.id}"><span>${esc(m.texto || (m.tipo === 'indecifrada' ? '[mensagem que o Farejador não conseguiu abrir: veja no celular]' : `[${m.tipo || 'mídia'}]`))}</span><small>${dataHora(m.momento)}${m.direcao === 'out' && st ? ` ${icone(st)}` : ''}${m.status === 'erro' ? ` <b class="erro">${esc(m.erro || 'falhou')}</b>` : ''}</small></div>`;
  }
  function blocoRevisao(d, texto = d.texto) {
    const r = revisar(texto, { passo: d.passo || 1, tipo: d.tipo, empresa: empDe(d.empresa_id)?.nome || '', lote: [] });
    if (!r.itens.length) return `<div class="dim mt-8 row gap-6" style="font-size:12.5px">${icone('check')}<span>Revisor: nada a apontar · ${r.palavras} palavras</span></div>`;
    return `<div class="aviso ${r.vetos ? 'vermelho' : 'laranja'} mt-8">${icone('alerta')}<div><b>Revisor: ${r.vetos ? `${r.vetos} veto${r.vetos > 1 ? 's' : ''}` : ''}${r.vetos && r.avisos ? ' e ' : ''}${r.avisos ? `${r.avisos} aviso${r.avisos > 1 ? 's' : ''}` : ''} · ${r.palavras} palavras</b>
      <ul style="margin:6px 0 0;padding-left:18px">${r.itens.map((i) => `<li>${i.nivel === 'veto' ? '<b>Veto.</b> ' : ''}${esc(i.dica)}${i.trecho ? ` <span class="dim">«${esc(i.trecho)}»</span>` : ''}</li>`).join('')}</ul></div></div>`;
  }
  function blocoFatos(d) {
    const ver = Array.isArray(d.verificacao) ? d.verificacao : [];
    if (!ver.length) return tipoDe(d) === 'abertura' || tipoDe(d) === 'corpo' ? `<div class="aviso vermelho mt-8">${icone('alerta')}<div>Sem tabela de verificação. Confira as frases antes de aprovar.</div></div>` : '';
    return `<details class="mt-8 dobra"><summary><span class="rotulo">Fatos conferidos · ${ver.length}</span></summary>
      <div class="tabela-wrap mt-8"><table class="tabela"><thead><tr><th>Frase</th><th>Fonte</th><th>Como conferi</th></tr></thead><tbody>${ver.map((x) => `<tr><td>${esc(x.frase || '')}</td><td>${esc(x.fonte || '')}</td><td>${esc(x.como_conferiu || x.como || '')}</td></tr>`).join('')}</tbody></table></div></details>`;
  }
  function blocoPorque(d) {
    const cr = (Array.isArray(d.revisao) ? d.revisao : []).find((x) => x.regra === 'critico');
    if (!d.raciocinio && !cr) return '';
    return `<div class="aviso ${cr && cr.nivel !== 'ok' ? 'laranja' : ''} mt-8">${icone('robo')}<div>${d.raciocinio ? `<b>Por quê:</b> ${esc(d.raciocinio)}` : ''}${cr ? `${d.raciocinio ? '<br>' : ''}<span class="dim">${esc(cr.dica)}</span>` : ''}</div></div>`;
  }

  /* Como a mensagem sai quando o Marcelo aprova (o mesmo da Mesa, com a vaga do dia contada como na Fila) */
  function ocupadosNoDia(dia) {
    return disp.filter((d) => (d.status === 'enviado' && d.enviado_em && diaBahia(d.enviado_em) === dia)
      || (['agendado', 'enviando'].includes(d.status) && d.agendado_para && diaBahia(d.agendado_para) === dia)).length;
  }
  /* Primeira vaga a partir de t: dentro da janela, com lugar no dia e de 4 a 7 minutos depois da última marcada no dia */
  function proximaVaga(t) {
    let alvo = naJanela(t) ? new Date(t) : proximaAbertura(t);
    for (let i = 0; alvo && i < 10; i++) {
      const dia = diaBahia(alvo);
      if (LIMITE_DIA - ocupadosNoDia(dia) <= 0) { alvo = proximaAbertura(new Date(`${dia}T23:59:00-03:00`)); continue; }
      const ultimo = disp.filter((d) => ['agendado', 'enviando'].includes(d.status) && d.agendado_para && diaBahia(d.agendado_para) === dia)
        .reduce((m, d) => Math.max(m, new Date(d.agendado_para).getTime()), 0);
      if (ultimo && alvo.getTime() < ultimo + 4 * 60000) {
        const depois = new Date(ultimo + (4 + Math.random() * 3) * 60000);
        alvo = naJanela(depois) ? depois : proximaAbertura(depois);
        continue;
      }
      return alvo;
    }
    return alvo;
  }
  function modoDe(d) {
    const t = tipoDe(d);
    if (t === 'followup') return { como: 'fila', h: proximaVaga(Math.max(d.sugerido_para ? new Date(d.sugerido_para).getTime() : 0, Date.now() + 2 * 60000)) };
    if ((d.passo || 1) > 1) {
      if (!liberado(d)) return { como: 'travado' };
      if (convDe(d.empresa_id)) return { como: 'agora' };
    }
    return { como: 'fila', h: proximaVaga(Math.max(d.sugerido_para ? new Date(d.sugerido_para).getTime() : 0, Date.now() + 20000)) };
  }
  function rotuloAprovar(d) {
    const m = modoDe(d);
    if (m.como === 'agora') return 'Aprovar e enviar';
    if (m.como === 'travado') return 'Espera o lead responder';
    if (!m.h) return 'Aprovar';
    return m.h.getTime() - Date.now() < 10 * 60000 ? 'Aprovar e enviar' : `Aprovar · sai ${quando(m.h)}`;
  }

  /* A linha de baixo da bolha, como a hora no WhatsApp: quando ela sai se você aprovar */
  function saidaTxt(d) {
    const m = modoDe(d);
    if (m.como === 'agora') return 'Prévia · sai assim que você aprovar';
    if (m.como === 'travado') return 'Prévia · sai quando ele responder';
    return m.h ? `Prévia · sai ${quando(m.h)} se você aprovar` : 'Prévia · ainda não saiu';
  }

  /* ------------------------------ material do lead (a coluna da direita) ------------------------------
     O que o painel da /prospecta-maps mostrava pra cada lead, aqui do lado da conversa (16/11/2026, pedido do Marcelo):
     os números da ficha, a tese da investigação, o roteiro de mensagens com a etapa de cada uma, a prévia e a proposta. */
  async function carregarMaterial(id) {
    const [p, a] = await Promise.all([
      sb.from('pesquisas').select('id,status,dados,criado_em').eq('empresa_id', id).eq('status', 'pronta').order('criado_em', { ascending: false }).limit(1),
      sb.from('atividades').select('criado_em,dados').eq('empresa_id', id).in('dados->>tipo_doc', ['previa', 'proposta']).order('criado_em', { ascending: false }).limit(10),
    ]);
    return { pesquisa: p.data?.[0] || null, docs: a.data || [] };
  }
  function etapaDe(d) {
    if (d.status === 'enviado') return ['verde', `Enviada ${d.enviado_em ? new Date(d.enviado_em).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', timeZone: 'America/Bahia' }) : ''}`];
    if (d.status === 'agendado') return ['violeta', d.agendado_para ? `Sai ${quando(d.agendado_para)}` : 'Agendada'];
    if (d.status === 'enviando') return ['azul', 'Enviando agora'];
    if (d.status === 'aprovado') return ['azul', 'Aprovada, sem horário'];
    if (d.status === 'erro') return ['vermelho', 'Não saiu'];
    return acionavel(d) ? ['laranja', 'Pra aprovar'] : ['cinza', 'Espera ele responder'];
  }
  function blocoMaterial(id, mat) {
    const e = empDe(id);
    if (!e) return '';
    const b = mat?.pesquisa?.dados?.briefing || null;
    const site = { sem: 'não tem', fora_do_ar: 'fora do ar', ruim: 'fraco', ok: 'no ar', desconhecido: 'não conferido' }[e.site_status] || 'não conferido';
    const dados = [
      e.google_nota ? [`${String(e.google_nota).replace('.', ',')} ★`, `${e.google_avaliacoes || 0} avaliações no Google`] : null,
      ['Site', site], e.instagram ? ['Instagram', `@${String(e.instagram).replace(/^@/, '')}`] : null,
      e.cnpj ? ['CNPJ', e.cnpj] : null, e.bairro || e.cidade ? ['Onde', [e.bairro, e.cidade].filter(Boolean).join(', ')] : null,
    ].filter(Boolean);
    const roteiro = disp.filter((d) => d.empresa_id === id && d.status !== 'cancelado')
      .sort((x, y) => (x.passo || 1) - (y.passo || 1) || new Date(x.criado_em) - new Date(y.criado_em));
    const docs = (t) => (mat?.docs || []).filter((d) => d.dados?.tipo_doc === t && d.dados?.url);
    const linhaDoc = (d) => `<div class="row gap-6 mt-4"><a class="btn xs" href="${esc(d.dados.url)}" target="_blank" rel="noopener">${icone('link')}Abrir</a><button class="btn xs fantasma" data-copiar-txt="${esc(d.dados.url)}">${icone('copiar')}Copiar link</button><small class="dim">${esc(relativo(d.criado_em))}</small></div>`;
    return `<div class="material">
      <div class="row"><b class="grow">Material do lead</b><button class="btn xs fantasma" data-a="ficha">${icone('predio')}Ficha</button></div>
      ${dados.length ? `<dl class="material-dados">${dados.map(([k, t]) => `<div><dt>${esc(k)}</dt><dd>${esc(t)}</dd></div>`).join('')}</dl>` : ''}
      ${b?.tese ? `<div class="material-sec"><div class="rotulo">A tese</div><p>${esc(b.tese)}</p></div>` : ''}
      ${(b?.nao_usar || []).length ? `<div class="material-sec"><div class="rotulo">Não usar na mensagem</div><ul>${b.nao_usar.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
      ${b?.vender?.fase1 ? `<div class="material-sec"><div class="rotulo">O que vender primeiro</div><p>${esc(b.vender.fase1)}</p></div>` : ''}
      ${roteiro.length ? `<div class="material-sec"><div class="rotulo">O roteiro · ${roteiro.length} ${roteiro.length === 1 ? 'mensagem' : 'mensagens'}</div>
        ${roteiro.map((d) => { const [cor, txt] = etapaDe(d); return `<div class="material-msg"><div class="row gap-6"><span class="selo mini cinza">${esc(TIPO[tipoDe(d)] || `Passo ${d.passo}`)}${d.variante ? ` ${esc(d.variante)}` : ''}</span><span class="selo mini ${cor}">${esc(txt)}</span><span class="grow"></span><button class="btn xs fantasma" data-copiar-txt="${esc(d.texto)}" aria-label="Copiar a mensagem">${icone('copiar')}</button></div><p>${esc(d.texto)}</p></div>`; }).join('')}</div>` : ''}
      <div class="material-sec"><div class="rotulo">Prévia do site</div>${docs('previa').map(linhaDoc).join('') || '<p class="dim">Nenhuma ainda. Sai só pra quem respondeu.</p>'}<button class="btn xs mt-4" data-a="previa">${icone('globo')}${docs('previa').length ? 'Gerar outra' : 'Gerar a prévia'}</button></div>
      <div class="material-sec"><div class="rotulo">Proposta</div>${docs('proposta').map(linhaDoc).join('') || '<p class="dim">Nenhuma ainda.</p>'}<button class="btn xs mt-4" data-a="proposta">${icone('arquivo')}${docs('proposta').length ? 'Fazer outra' : 'Fazer a proposta em PDF'}</button></div>
    </div>`;
  }

  function blocoProposta(id) {
    const ag = agDe(id), esp = espDe(ag), nome = esp?.nome || 'O agente';
    const ops = pendentes(id).filter(acionavel);
    const partes = [];
    if (ag?.recomendacao) {
      const r = ag.recomendacao, sx = r.sinais || {};
      const nomeTipo = { geladeira: 'pôr na geladeira', perdido: 'encerrar como perdido', ganho: 'marcar como ganho' }[r.tipo] || 'parar por agora';
      const volta = (r.voltar_em ? new Date(r.voltar_em) : new Date(Date.now() + 45 * 864e5)).toLocaleDateString('en-CA', { timeZone: 'America/Bahia' });
      const sinais = [sx.tentativas_sem_resposta != null && `${sx.tentativas_sem_resposta} tentativa${sx.tentativas_sem_resposta === 1 ? '' : 's'} sem resposta`, sx.dias_sem_resposta && `${sx.dias_sem_resposta} dias de silêncio`, sx.recusou && 'recusa clara na última fala'].filter(Boolean);
      partes.push(`<div class="caixa-decisao" data-bloco="rec">
        <div class="painel-recomenda"><span class="painel-porque-ic vermelho">${icone('alerta')}</span><div class="grow"><b>${esc(nome)} recomenda ${esc(nomeTipo)}</b><p>${esc(r.resumo || '')}</p>
          ${sinais.length ? `<ul class="rec-sinais">${sinais.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</div></div>
        ${r.tipo === 'geladeira' || !r.tipo ? `<label class="rotulo-campo mt-8">Voltar a tentar em <input class="inp" type="date" data-rec-data value="${volta}" min="${hojeBahia()}"></label>` : ''}
        <div class="row wrap gap-6 mt-8"><button class="btn sm fantasma" data-a="rec-continuar">${icone('play')}Continuar acompanhando</button>
          ${r.tipo !== 'perdido' ? `<button class="btn sm" data-a="rec-perdido">${icone('x')}Encerrar como perdido</button>` : ''}<span class="grow"></span>
          <button class="btn sm prim" data-a="rec-aprovar">${icone('check')}${r.tipo === 'perdido' ? 'Encerrar como perdido' : r.tipo === 'ganho' ? 'Marcar como ganho' : 'Pôr na geladeira'}</button></div></div>`);
    }
    if (ag?.fase === 'precisa_voce' && ag.precisa_de_voce) {
      partes.push(`<div class="caixa-decisao" data-bloco="pedido">
        <div class="rev-pedido"><span class="rev-ctx-ic laranja">${icone('comentario')}</span><div><b>${esc(nome)} precisa de você</b><p>${esc(ag.precisa_de_voce)}</p></div></div>
        ${ops.length ? '' : `<textarea class="txt mt-8" data-resposta rows="2" placeholder="O que você viu ou decidiu. Vai pra memória do agente; nada sai pro lead."></textarea>
        <div class="row gap-6 mt-8"><button class="btn sm fantasma" data-a="resolvido">${icone('check')}Já resolvi</button><span class="grow"></span><button class="btn sm prim" data-a="responder-agente">${icone('enviar')}Mandar pro agente</button></div>`}</div>`);
    }
    if (ops.length) {
      const d0 = ops[0];
      partes.push(`<div class="rev-entra"><span>${convDe(id) ? 'Entra aqui na conversa se você aprovar' : 'A primeira mensagem, se você aprovar'}</span></div>
        ${ops.length > 1 ? `<div class="mesa-abas rev-abas" role="tablist" aria-label="Opções de mensagem">${ops.map((d, i) => `<button role="tab" class="${i ? '' : 'on'}" aria-selected="${!i}" data-aba-op="${i}" title="${esc(d.angulo || '')}"><b>${esc(d.variante || 'ABC'[i])}</b><span>${esc(d.angulo || `Opção ${d.variante || 'ABC'[i]}`)}</span></button>`).join('')}</div>` : ''}
        ${ops.map((d, i) => `<div class="rev-rascunho" data-id="${d.id}" data-op="${i}" ${i ? 'hidden' : ''}>
          <div class="rev-rascunho-cab">${ag ? `<span class="rev-rob">${icone('robo')}</span><b>Rascunho ${esp ? `de ${esc(esp.nome)}` : 'do agente'}</b>` : `<span class="rev-rob">${sparkClaude(14)}</span><b>Rascunho do Claude</b>`}
            <span class="selo mini cinza">${esc(TIPO[tipoDe(d)] || `Passo ${d.passo}`)}</span>${ops.length > 1 ? `<span class="selo mini laranja">Opção ${esc(d.variante || 'ABC'[i])}</span>` : ''}${d.angulo ? `<span class="rev-angulo">${esc(d.angulo)}</span>` : ''}
            ${d.sugerido_para ? `<span class="selo mini violeta">${icone('agenda')}${esc(quando(d.sugerido_para))}</span>` : ''}</div>
          <textarea class="rev-bolha" data-texto rows="3" aria-label="Texto da mensagem (pode editar)">${esc(d.texto)}</textarea>
          <div class="rev-rascunho-pe"><span class="rev-nao-saiu">${icone('relogio')}${esc(saidaTxt(d))}</span></div>
          ${blocoPorque(d)}<div data-revisao>${blocoRevisao(d)}</div>${blocoFatos(d)}
        </div>`).join('')}
        <div class="rev-motivo" hidden></div>
        <div class="row wrap gap-6 mt-12 caixa-acoes">
          <button class="btn sm fantasma" data-a="rejeitar">${icone('x')}Rejeitar</button>
          ${ag ? `<button class="btn sm" data-a="refazer">${icone('atualizar')}Refazer</button>` : ''}
          <span class="grow"></span>
          <button class="btn sm" data-a="agendar">${icone('agenda')}Agendar…</button>
          <button class="btn prim" data-a="aprovar">${icone(modoDe(d0).como === 'agora' ? 'enviar' : 'check')}${esc(rotuloAprovar(d0))}</button></div>`);
    }
    const quietos = pendentes(id).filter((d) => !acionavel(d));
    if (quietos.length && !ops.length) {
      partes.push(`<details class="caixa-prontidao dobra"><summary><span class="rotulo">${icone('relogio')} Corpo pronto: sai quando ${esc(nomeDe(id))} responder</span></summary>
        ${quietos.map((d) => `<div class="msg-sugerida mt-8">${quietos.length > 1 ? `<b>Opção ${esc(d.variante || 'A')}${d.angulo ? ` · ${esc(d.angulo)}` : ''}:</b> ` : ''}${esc(d.texto)}</div>`).join('')}
        <p class="dim mt-8" style="font-size:12.5px">Quando ele responder, este lead sobe pra "Sua vez" com a mensagem pronta. A regra da casa é mandar em até 1 hora.</p></details>`);
    }
    for (const d of noAr(id)) {
      const ag2 = d.status === 'agendado' || d.status === 'enviando';
      partes.push(`<div class="caixa-noar" data-id="${d.id}"><div class="row gap-6"><span class="selo ${ag2 ? 'violeta' : 'azul'} mini">${icone(ag2 ? 'agenda' : 'check')}${d.status === 'enviando' ? 'Enviando agora' : ag2 ? `Agendada · ${esc(quando(d.agendado_para))}` : 'Aprovada, sem horário'}</span><span class="grow"></span>
        ${d.status !== 'enviando' ? `<button class="btn xs" data-a="horario">${icone('relogio')}${ag2 ? 'Mudar horário' : 'Escolher horário'}</button><button class="btn xs fantasma" data-a="desagendar">${icone('x')}Voltar pra aprovar</button>` : ''}</div>
        <div class="msg-sugerida mt-8">${esc(d.texto)}</div></div>`);
    }
    for (const d of comErro(id)) {
      partes.push(`<div class="caixa-noar erro" data-id="${d.id}"><div class="aviso vermelho">${icone('alerta')}<div><b>Não saiu.</b> ${esc(d.erro || 'O Farejador não conseguiu enviar.')}</div></div>
        <div class="msg-sugerida mt-8">${esc(d.texto)}</div><div class="row gap-6 mt-8"><span class="grow"></span><button class="btn xs" data-a="desagendar">${icone('editar')}Revisar e aprovar de novo</button></div></div>`);
    }
    return partes.join('');
  }

  function ladoLeitura(id) {
    const c = convDe(id), e = empDe(id), a = c?.analise;
    const analisando = c && ['fila', 'processando'].includes(c.analise_status);
    const ultimaIn = [...msgsAbertas].reverse().find((m) => m.direcao === 'in');
    const objs = ultimaIn ? detectarObjecoes(ultimaIn.texto || '') : [];
    const ctx = e?.gancho || e?.dor || '';
    const tese = agDe(id)?.plano?.tese;
    const sug = [...(a?.sugestoes || []).map((s, i) => [s.rotulo || `Opção ${i + 1}`, s.texto, 'claude']),
      ...(a?.respostas_provaveis || []).map((r) => [r.se, String(r.entao).replace(/\s*\([^)]*\)\s*$/, ''), 'cinza']),
      ...(!a?.sugestoes?.length && objs.length ? [[`Playbook: ${objs[0].rotulo}`, objs[0].resposta, 'laranja']] : [])];
    return `
      ${ctx || tese ? `<div class="leitura"><div class="rotulo mb-8">Por que este lead</div>${ctx ? `<p>${esc(ctx)}</p>` : ''}${tese ? `<p class="dim mt-8"><b>Tese do agente:</b> ${esc(tese)}</p>` : ''}</div>` : ''}
      ${c ? `<div class="leitura">
        <div class="row"><span class="icone-caixa sm claude">${sparkClaude(18)}</span><b class="grow">Leitura do Claude</b>
          <button class="btn xs claude" data-a="analisar" ${analisando ? 'disabled' : ''}>${analisando ? `<span class="claude-pensando">${sparkClaude(12)}</span>Analisando` : `${icone('atualizar')}${a ? 'De novo' : 'Analisar'}`}</button></div>
        ${a ? `<div class="row wrap gap-6 mt-8">${a.temperatura ? `<span class="selo ${a.temperatura === 'quente' ? 'vermelho' : a.temperatura === 'frio' ? 'azul' : 'amarelo'}">${icone('termometro')}${esc(a.temperatura)}</span>` : ''}${c.analise_em ? `<small class="dim">${relativo(c.analise_em)}</small>` : ''}</div>
          ${a.momento ? `<p class="mt-8"><b>${esc(a.momento)}</b></p>` : ''}${a.resumo ? `<p class="mt-8">${esc(a.resumo)}</p>` : ''}
          ${(a.objecoes || []).length ? `<div class="rotulo mt-12 mb-8">Objeções</div>${a.objecoes.map((o) => `<div class="objecao"><b>${esc(o.rotulo)}</b>${o.leitura ? `<p class="dim">${esc(o.leitura)}</p>` : ''}</div>`).join('')}` : ''}
          ${a.evitar?.length ? `<div class="aviso vermelho mt-8">${icone('alerta')}<div><b>Não diga</b><br>${a.evitar.map(esc).join('<br>')}</div></div>` : ''}
          ${a.proximo_estagio && e && a.proximo_estagio !== e.estagio && estado.estagios.some((s) => s.id === a.proximo_estagio) ? `<button class="btn sm bloco mt-8" data-a="mover" data-estagio="${esc(a.proximo_estagio)}">${icone('esteira')}Mover para ${esc(estado.estagios.find((s) => s.id === a.proximo_estagio).nome)}</button>` : ''}`
          : `<p class="dim mt-8">${analisando ? (farejadorOnline() ? 'O Claude está lendo a conversa…' : 'Na fila: roda quando o Farejador ligar.') : 'Peça a leitura: objeções, temperatura e a resposta certa.'}</p>`}</div>` : ''}
      ${c && sug.length ? `<div class="respostas"><div class="rotulo mb-8">Respostas prontas</div>${sug.map(([r, t, cor]) => `<div class="sugestao-resp"><div class="row"><span class="selo ${cor} mini">${esc(r)}</span><span class="grow"></span><button class="btn xs" data-usar="${esc(t)}">Usar</button></div><p>${esc(t)}</p></div>`).join('')}</div>` : ''}
      ${c ? `<details class="respostas"><summary class="rotulo">Playbook de objeções</summary><div class="chips mt-8">${estado.playbook.map((o) => `<button class="chip" data-play="${o.id}">${esc(o.rotulo)}</button>`).join('')}</div></details>` : ''}`;
  }

  async function abrir(id, { manterRolagem = false } = {}) {
    selecionado = id; novidade = false;
    history.replaceState(null, '', `#/caixa?lead=${id}`);
    $('.inbox', v)?.classList.add('com-conversa');
    if (innerWidth <= 900 && !manterRolagem) scrollTo(0, 0);
    desenharLista();
    const painel = $('[data-painel]', v);
    const c = convDe(id), e = empDe(id), ag = agDe(id);
    const rolagem = manterRolagem ? $('[data-msgs]', painel)?.scrollTop : null;
    if (!manterRolagem) painel.innerHTML = `<div style="padding:20px">${esqueleto(8, 26)}</div>`;
    msgsAbertas = [];
    const promMaterial = carregarMaterial(id).catch(() => null);
    if (c) {
      const { data } = await sb.from('whatsapp_mensagens').select('*').eq('conversa_id', c.id).order('momento', { ascending: false }).limit(150);
      msgsAbertas = (data || []).reverse();
      if (c.nao_lidas) { sb.from('whatsapp_conversas').update({ nao_lidas: 0 }).eq('id', c.id).then(() => {}); c.nao_lidas = 0; desenharLista(); }
    }
    const material = await promMaterial;
    if (selecionado !== id) return;
    const nome = nomeDe(id, c), tel = c?.telefone || e?.whatsapp || '';
    painel.innerHTML = `
      <header class="conv-cab">
        <button class="btn icone sm conv-voltar" data-a="voltar-lista" aria-label="Voltar para a lista">${icone('setae')}</button>
        ${avatar(id, nome, '')}
        <div class="grow" style="min-width:0"><b class="ellipsis" style="display:block">${esc(nome)}</b><div class="dim ellipsis" style="font-size:12.5px">${esc(telefoneBonito(tel))}${e?.categoria ? ` · ${esc(e.categoria)}` : ''}${ag ? ` · ${icone('robo')} ${esc(espDe(ag)?.nome || 'agente')}` : ''}</div></div>
        ${e ? `${seloEstagio(e.estagio)}<button class="btn sm" data-a="ficha">${icone('predio')}Ficha</button>` : ''}
        ${tel ? `<a class="btn icone sm" href="${linkWhats(tel)}" target="_blank" rel="noopener" aria-label="Abrir no WhatsApp">${icone('whatsapp')}</a>` : ''}
        <button class="btn icone sm" data-a="mais" aria-label="Mais">${icone('pontos')}</button>
      </header>
      <div class="conv-corpo">
        <div class="conv-msgs" data-msgs>
          ${msgsAbertas.length ? msgsAbertas.map(bolha).join('') : `<div class="wa-dia caixa-sem-conversa">${c ? 'Sem mensagens sincronizadas ainda' : 'Primeira conversa: ele ainda não recebeu nada seu'}</div>`}
          <div class="caixa-proposta" data-proposta="${id}">${blocoProposta(id)}</div>
        </div>
        <aside class="conv-lado">${blocoMaterial(id, material)}${ladoLeitura(id)}</aside>
      </div>
      ${c ? `<footer class="conv-pe">
        <div class="grow" style="min-width:0"><textarea class="txt" data-livre rows="2" placeholder="Escreva uma resposta sua. Enter envia, Shift+Enter quebra linha."></textarea><div data-revisao-livre></div></div>
        <div class="col gap-6"><button class="btn prim" data-a="enviar-livre">${icone('enviar')}Enviar</button>
          <a class="btn sm" data-abrir-wa target="_blank" rel="noopener" href="${linkWhats(c.telefone)}">${icone('whatsapp')}No app</a></div>
      </footer>` : ''}`;
    $$('.rev-rascunho:not([hidden]) [data-texto]', painel).forEach(ajustar);
    const box = $('[data-msgs]', painel);
    if (box) box.scrollTop = rolagem ?? (pendentes(id).some(acionavel) ? box.scrollHeight : box.scrollHeight);
  }

  function ajustar(ta) { if (!ta || !ta.offsetParent) return; ta.style.height = 'auto'; ta.style.height = `${ta.scrollHeight + 2}px`; }
  /* Tempo real sem apagar o que o Marcelo está escrevendo */
  function editando() {
    const p = $('[data-painel]', v);
    if (!p) return false;
    if (document.activeElement && p.contains(document.activeElement) && document.activeElement.matches('textarea')) return true;
    if ($('[data-livre]', p)?.value.trim() || $('[data-resposta]', p)?.value.trim()) return true;
    return $$('.rev-rascunho [data-texto]', p).some((ta) => umaLinha(ta.value) !== umaLinha(ta.defaultValue)) || !$('.rev-motivo', p)?.hidden;
  }
  function avisarNovidade() {
    if (novidade) return; novidade = true;
    const cab = $('[data-painel] .conv-cab', v);
    cab?.insertAdjacentHTML('beforeend', `<button class="btn xs prim caixa-novidade" data-a="atualizar">${icone('atualizar')}Tem novidade: atualizar</button>`);
  }

  /* ------------------------------ ações ------------------------------ */
  async function diario(empresaId, aconteceu, gatilho = 'nota') {
    const a = agDe(empresaId); if (!a) return;
    await sb.from('agente_eventos').insert({ agente_id: a.id, empresa_id: empresaId, gatilho, aconteceu, dados: {}, autor: quem() });
  }
  async function anotar(empresaId, texto, tipo = 'fato') {
    const a = agDe(empresaId); if (!a) return;
    const mem = { ...(a.memoria || {}) };
    const hoje = new Date().toLocaleDateString('pt-BR', { timeZone: 'America/Bahia' });
    if (tipo === 'correcao') mem.correcoes = [...(mem.correcoes || []), { texto, data: hoje, fonte: 'Marcelo' }].slice(-30);
    else mem.fatos = [...(mem.fatos || []), { fato: texto, fonte: 'Marcelo', data: hoje }].slice(-60);
    await sb.from('agentes').update({ memoria: mem }).eq('id', a.id);
    a.memoria = mem;
  }
  /* Mesmo contrato do lib/agentes.mjs: um ciclo por vez por lead; acontecimento novo com ciclo na fila entra nele */
  async function pedirCiclo(empresaId, gatilho, detalhe) {
    const ev = { gatilho, detalhe, em: new Date().toISOString() };
    const { data: esp } = await sb.from('jobs').select('id,entrada').eq('tipo', 'agente_ciclo').eq('empresa_id', empresaId).eq('status', 'fila').order('criado_em').limit(1);
    if (esp?.[0]) { await sb.from('jobs').update({ entrada: { ...esp[0].entrada, eventos: [...(esp[0].entrada?.eventos || []), ev] } }).eq('id', esp[0].id); return; }
    await criarJob('agente_ciclo', { eventos: [ev] }, { empresa_id: empresaId }, 2);
    await sb.from('agentes').update({ fase: 'trabalhando' }).eq('empresa_id', empresaId).not('fase', 'in', '(geladeira,ganho,perdido)');
  }

  /* "Aprovar e enviar" de resposta a quem falou sai na hora: 5 segundos pra desfazer antes de ir pro WhatsApp */
  function contagem(btn, seg = 5) {
    return new Promise((resolve) => {
      const orig = btn.innerHTML, acao = btn.dataset.a; let n = seg;
      btn.dataset.a = 'contando'; btn.classList.add('contando'); btn.style.setProperty('--dur', `${seg}s`);
      const pinta = () => { btn.innerHTML = `${icone('x')}Desfazer · sai em ${n}s`; };
      const fim = (ok) => { clearInterval(t); btn.removeEventListener('click', parar, true); btn.dataset.a = acao; btn.classList.remove('contando'); btn.innerHTML = orig; resolve(ok); };
      const parar = (e) => { e.stopPropagation(); e.preventDefault(); fim(false); toast('Desfeito. Nada saiu.', 'info'); };
      btn.addEventListener('click', parar, true);
      pinta();
      const t = setInterval(() => { n -= 1; if (n <= 0) fim(true); else pinta(); }, 1000);
    });
  }

  async function aprovar(d, texto, btn, horaEscolhida = null) {
    const m = horaEscolhida ? { como: 'fila', h: horaEscolhida } : modoDe(d);
    const e = empDe(d.empresa_id) || {};
    if (m.como === 'travado') { toast('Esta mensagem só sai depois que o lead responder', 'erro'); return false; }
    if (e.regulado && /garant|100%|cura|melhor d|resultado certo|antes e depois/i.test(texto)
      && !(await confirmar('Atenção: setor regulado', `${e.conselho || 'O conselho'} proíbe promessa de resultado, superlativo e antes/depois. Aprovar mesmo assim?`, { rotulo: 'Aprovar mesmo assim', perigo: true }))) return false;
    if (revisar(texto, { passo: d.passo || 1, tipo: d.tipo, empresa: e.nome, lote: [] }).vetos
      && !(await confirmar('O revisor tem veto nesta mensagem', 'Leia os pontos em vermelho no rascunho. Aprovar mesmo assim?', { rotulo: 'Aprovar mesmo assim', perigo: true }))) return false;
    const agora = new Date().toISOString();
    const ag = agDe(d.empresa_id), antes = { fase: ag?.fase, precisa_de_voce: ag?.precisa_de_voce ?? null };
    let outras = [];
    try {
      if (m.como === 'agora') {
        if (!naJanela(Date.now()) && !(await confirmar('Fora do horário comercial', 'É resposta a quem falou com você, então pode ir. Enviar agora?', { rotulo: 'Enviar agora' }))) return false;
        if (!(await contagem(btn))) return false;
        botaoCarregando(btn, true);
        const c = convDe(d.empresa_id);
        const { data: msg, error } = await sb.from('whatsapp_mensagens').insert({ conversa_id: c.id, direcao: 'out', texto, status: 'fila', enviado_por: quem() }).select().single();
        if (error) throw error;
        await criarJob('whatsapp_enviar', { mensagem_id: msg.id, texto, telefone: c.telefone, jid: c.jid }, { conversa_id: c.id, empresa_id: d.empresa_id }, 1);
        const { error: e2 } = await sb.from('disparos').update({ texto, status: 'enviado', enviado_em: agora, aprovado_por: quem(), aprovado_em: agora }).eq('id', d.id).eq('status', 'rascunho');
        if (e2) throw e2;
      } else {
        if (!m.h) throw new Error('Não achei horário comercial com vaga nos próximos dias');
        if (LIMITE_DIA - ocupadosNoDia(diaBahia(m.h)) <= 0) throw new Error(`O dia ${diaBahia(m.h).split('-').reverse().join('/')} já tem ${LIMITE_DIA} envios. Escolha outro dia em "Agendar…".`);
        botaoCarregando(btn, true);
        const { data: ok, error } = await sb.from('disparos').update({ texto, status: 'agendado', agendado_para: m.h.toISOString(), lote_id: crypto.randomUUID(), aprovado_por: quem(), aprovado_em: agora })
          .eq('id', d.id).eq('status', 'rascunho').select('id');
        if (error) throw error;
        if (!ok?.length) throw new Error('Esta mensagem já foi decidida em outra tela. A caixa vai atualizar.');
      }
      // Só uma opção por passo sai: as outras ficam registradas como deixadas de lado (o agente aprende com a escolha)
      outras = disp.filter((x) => x.id !== d.id && x.empresa_id === d.empresa_id && (x.passo || 1) === (d.passo || 1) && x.status === 'rascunho').map((x) => x.id);
      if (outras.length) await sb.from('disparos').update({ status: 'cancelado', erro: `Descartada: você aprovou a abordagem ${d.variante || 'A'}` }).in('id', outras);
      if (ag) {
        await sb.from('agentes').update({ fase: 'esperando_lead', precisa_de_voce: null }).eq('empresa_id', d.empresa_id);
        await diario(d.empresa_id, `Marcelo aprovou ${d.variante ? `a opção ${d.variante}` : 'a mensagem'}${texto !== d.texto ? ' com edição' : ''} (${TIPO[tipoDe(d)] || `passo ${d.passo}`}) ${m.como === 'agora' ? 'e ela foi enviada na hora' : `pra sair ${quando(m.h)}`}`);
      }
      if (m.como === 'agora') toast(farejadorOnline() ? `Enviada pra ${e.nome || 'o lead'} pelo WhatsApp` : 'Na fila: sai quando o Farejador ligar', 'info');
      else toast(`${horaEscolhida ? 'Agendada' : 'Aprovada'}: sai ${quando(m.h)}`, 'info', { ms: 9000, acao: { rotulo: 'Desfazer', fn: () => desfazer(d, outras, antes) } });
    } catch (err) { toast(erroAmigavel(err), 'erro'); botaoCarregando(btn, false); carregar(); return false; }
    return true;
  }
  async function desfazer(d, outras, antes) {
    const { data, error } = await sb.from('disparos').update({ status: 'rascunho', agendado_para: null, lote_id: null, aprovado_por: null, aprovado_em: null })
      .eq('id', d.id).in('status', ['agendado', 'aprovado']).select('id');
    if (error) { toast(erroAmigavel(error), 'erro'); return; }
    if (!data?.length) { toast('Tarde demais: o Farejador já pegou essa mensagem pra enviar.', 'erro'); return; }
    if (outras.length) await sb.from('disparos').update({ status: 'rascunho', erro: null }).in('id', outras);
    if (agDe(d.empresa_id)) {
      await sb.from('agentes').update({ fase: antes.fase || 'pronto_aprovar', precisa_de_voce: antes.precisa_de_voce }).eq('empresa_id', d.empresa_id);
      await diario(d.empresa_id, 'Marcelo desfez a aprovação; a mensagem voltou pra aprovação');
    }
    toast('Desfeito. A mensagem voltou pra sua aprovação.', 'info');
    carregar();
  }

  /* Escolher dia e hora: só dentro da janela de envio e com vaga no dia (o mesmo da Fila e da Mesa) */
  function escolherHorario({ titulo, subtitulo, atual }) {
    return new Promise((resolve) => {
      let res = null;
      const base = atual && new Date(atual) > new Date() ? new Date(atual) : (naJanela(Date.now() + 30 * 60000) ? new Date(Date.now() + 30 * 60000) : proximaAbertura(Date.now()));
      const dia = diaBahia(base), hh = base.toLocaleTimeString('pt-BR', { timeZone: 'America/Bahia', hour: '2-digit', minute: '2-digit' });
      const md = modal({ titulo, subtitulo, icone: 'agenda', corpo: `
        <div class="row wrap gap-12"><label class="rotulo-campo">Dia<input class="inp" type="date" data-dia value="${dia}" min="${hojeBahia()}"></label>
          <label class="rotulo-campo">Hora<input class="inp" type="time" data-hora value="${hh}" step="300"></label></div>
        <p class="dim mt-12" style="font-size:12.5px" data-info></p>`,
      pe: `<button class="btn" data-fechar>Cancelar</button><button class="btn prim" data-ok>${icone('agenda')}Salvar o horário</button>`, aoFechar: () => resolve(res) });
      const info = () => {
        const dd = $('[data-dia]', md.el).value, h = $('[data-hora]', md.el).value;
        const t = dd && h ? new Date(`${dd}T${h}:00-03:00`) : null;
        const p = $('[data-info]', md.el);
        if (!t) { p.textContent = ''; return null; }
        const livres = LIMITE_DIA - ocupadosNoDia(dd);
        const erro = t < new Date() ? 'Esse horário já passou.' : !naJanela(t.getTime()) ? 'Fora da janela de envio (seg a sex 8h30 às 18h, sábado 9h às 12h).' : livres <= 0 ? `Esse dia já tem ${LIMITE_DIA} envios.` : '';
        p.innerHTML = erro ? `<span style="color:#ff8a8a">${esc(erro)}</span>` : `Sai ${esc(quando(t))}. ${livres} vaga${livres === 1 ? '' : 's'} no dia (limite ${LIMITE_DIA}).`;
        return erro ? null : t;
      };
      md.el.addEventListener('input', info); info();
      $('[data-ok]', md.el).onclick = () => { const t = info(); if (!t) { toast('Escolha um dia e hora dentro da janela', 'erro'); return; } res = t; md.fechar(); };
    });
  }

  /* Rejeitar e refazer: o motivo é pedido ali mesmo, no lugar dos botões */
  function abrirMotivo(painel, tipo) {
    const ag = agDe(selecionado);
    const T = {
      rejeitar: ['Por que não mandar?', ag ? 'Nada sai. O agente guarda o motivo e só escreve de novo quando o lead falar ou a data chegar.' : 'Nada sai, e a mensagem sai da caixa.', 'Ex.: ela já disse que tem agência.', 'Rejeitar a mensagem', 'x', 'perigo'],
      refazer: ['O que mudar?', 'A proposta sai e o agente escreve outra lendo o que você pedir. Ela volta pra cá quando ficar pronta.', 'Ex.: está longa, falou de preço.', 'Pedir outra versão', 'atualizar', 'prim'],
    }[tipo];
    const box = $('.rev-motivo', painel);
    box.innerHTML = `<label class="rotulo-campo"><span><b>${T[0]}</b> <span class="dim">Opcional${ag ? ', mas ensina o agente' : ''}.</span></span>
        <textarea class="txt" data-motivo rows="2" placeholder="${esc(T[2])}"></textarea></label>
      <p class="dim" style="font-size:12.5px">${T[1]}</p>
      <div class="row gap-6"><span class="grow"></span><button class="btn sm fantasma" data-a="motivo-voltar">Voltar</button><button class="btn sm ${T[5]}" data-a="motivo-ok" data-tipo="${tipo}">${icone(T[4])}${T[3]}</button></div>`;
    box.hidden = false; $('.caixa-acoes', painel).hidden = true;
    $('[data-motivo]', box).focus();
  }

  async function enviarLivre(btn) {
    const painel = $('[data-painel]', v), c = convDe(selecionado), e = empDe(selecionado);
    const ta = $('[data-livre]', painel); const t = ta.value.trim();
    if (!t || !c) { ta?.focus(); return; }
    if (estado.farejador?.whatsapp_status !== 'conectado' || !farejadorOnline()) {
      if (!(await confirmar('WhatsApp não está conectado', 'A mensagem vai para a fila e sai quando o Farejador conectar. Prefere abrir no app do WhatsApp agora?', { rotulo: 'Deixar na fila' }))) return;
    }
    if (e?.regulado && /garant|100%|cura|melhor d|resultado certo|antes e depois/i.test(t)
      && !(await confirmar('Atenção: setor regulado', `${e.conselho || 'Conselho'} proíbe promessa de resultado, superlativo e antes/depois. Enviar mesmo assim?`, { rotulo: 'Enviar mesmo assim', perigo: true }))) return;
    botaoCarregando(btn, true);
    try {
      const { data: msg, error } = await sb.from('whatsapp_mensagens').insert({ conversa_id: c.id, direcao: 'out', texto: t, status: 'fila', enviado_por: quem() }).select().single();
      if (error) throw error;
      await criarJob('whatsapp_enviar', { mensagem_id: msg.id, texto: t, telefone: c.telefone, jid: c.jid }, { conversa_id: c.id, empresa_id: c.empresa_id }, 1);
      if (agDe(selecionado)) await diario(selecionado, `Marcelo respondeu direto pela conversa: «${t.slice(0, 200)}»`);
      ta.value = ''; $('[data-revisao-livre]', painel).innerHTML = '';
      const box = $('[data-msgs]', painel), prop = $('.caixa-proposta', box);
      prop.insertAdjacentHTML('beforebegin', bolha(msg)); box.scrollTop = box.scrollHeight;
      $('.caixa-sem-conversa', box)?.remove();
    } catch (err) { toast(erroAmigavel(err), 'erro'); }
    botaoCarregando(btn, false);
  }

  async function acao(b) {
    const a = b.dataset.a, id = selecionado, painel = $('[data-painel]', v);
    const vis = $('.rev-rascunho:not([hidden])', painel);
    const dVis = vis && disp.find((x) => x.id === vis.dataset.id);
    const linha = b.closest('[data-id]'); const dLinha = linha && disp.find((x) => x.id === linha.dataset.id);
    const ag = agDe(id), c = convDe(id), e = empDe(id);
    switch (a) {
      case 'voltar-lista':
        selecionado = null; history.replaceState(null, '', '#/caixa');
        $('.inbox', v)?.classList.remove('com-conversa'); desenharLista(); return;
      case 'atualizar': return abrir(id);
      case 'ficha': return abrirFicha(id);
      case 'previa': if (e) (await import('../documentos.js')).abrirPrevia(e); return;
      case 'proposta': if (e) (await import('../documentos.js')).abrirProposta(e); return;
      case 'mais':
        return menu(b, [
          ...(c ? [{ icone: 'copiar', rotulo: 'Copiar telefone', fn: () => copiar(c.telefone) }] : []),
          { icone: 'predio', rotulo: 'Ver a ficha', fn: () => abrirFicha(id) },
          ...(ag ? [{ icone: 'robo', rotulo: 'Ver na Mesa (diário e escritório)', fn: () => { location.hash = `#/agentes?lead=${id}`; } }] : []),
          ...(c ? [
            { icone: c.silenciada ? 'olho' : 'escudo', rotulo: c.silenciada ? 'Voltar ao resumo do dia' : 'Tirar do resumo do dia', fn: async () => { await sb.from('whatsapp_conversas').update({ silenciada: !c.silenciada }).eq('id', c.id); toast(c.silenciada ? 'Volta a contar no resumo do dia' : 'Fora do resumo do dia'); carregar(); } },
            { icone: 'arquivo', rotulo: c.arquivada ? 'Desarquivar conversa' : 'Arquivar conversa', fn: async () => { await sb.from('whatsapp_conversas').update({ arquivada: !c.arquivada }).eq('id', c.id); toast(c.arquivada ? 'Desarquivada' : 'Arquivada'); selecionado = null; carregar(); } },
            '-', { icone: 'lixo', rotulo: 'Tirar a conversa do CRM', perigo: true, fn: async () => {
              if (!(await confirmar('Tirar esta conversa do CRM?', 'Ela some do painel e as mensagens salvas aqui são apagadas. No WhatsApp do celular nada muda. A ficha e as mensagens para aprovar continuam.', { rotulo: 'Tirar', perigo: true }))) return;
              const { error } = await sb.from('whatsapp_conversas').delete().eq('id', c.id);
              if (error) { toast(erroAmigavel(error), 'erro'); return; }
              toast('Conversa tirada do CRM'); carregar();
            } }] : []),
        ]);
      case 'analisar':
        botaoCarregando(b, true);
        try {
          await criarJob('analisar_conversa', {}, { conversa_id: c.id, empresa_id: c.empresa_id }, 2);
          await sb.from('whatsapp_conversas').update({ analise_status: 'fila' }).eq('id', c.id);
          toast(farejadorOnline() ? 'O Claude está lendo a conversa' : 'Análise na fila (Farejador offline)', 'info');
        } catch (err) { toast(erroAmigavel(err), 'erro'); botaoCarregando(b, false); }
        return;
      case 'mover': await moverEstagio(e, b.dataset.estagio); return carregar();
      case 'enviar-livre': return enviarLivre(b);
      case 'aprovar': case 'agendar': {
        if (!dVis) return;
        const texto = umaLinha($('[data-texto]', vis).value);
        if (!texto) { toast('A mensagem está vazia.', 'erro'); return; }
        let h = null;
        if (a === 'agendar') {
          h = await escolherHorario({ titulo: 'Agendar esta mensagem', subtitulo: `${nomeDe(id, c)}. Ela fica aprovada e sai sozinha no dia e na hora, pelo WhatsApp conectado.`, atual: dVis.sugerido_para });
          if (!h) return;
        }
        if (await aprovar(dVis, texto, a === 'agendar' ? $('[data-a="aprovar"]', painel) : b, h)) await carregar();
        return;
      }
      case 'rejeitar': case 'refazer': return abrirMotivo(painel, a);
      case 'motivo-voltar': $('.rev-motivo', painel).hidden = true; $('.caixa-acoes', painel).hidden = false; return;
      case 'motivo-ok': {
        const m = $('[data-motivo]', painel).value.trim();
        const ops = pendentes(id);
        botaoCarregando(b, true);
        if (b.dataset.tipo === 'refazer') {
          if (ops.length) await sb.from('disparos').update({ status: 'cancelado', erro: `Outra opção pedida pelo Marcelo${m ? `: ${m}` : ''}` }).in('id', ops.map((d) => d.id)).eq('status', 'rascunho');
          if (m) await anotar(id, `Pediu outra opção no lugar de «${ops.map((d) => d.texto.slice(0, 120)).join('» e «')}»: ${m}`, 'correcao');
          await diario(id, `Marcelo pediu outra opção${m ? `: ${m}` : ''}`);
          await pedirCiclo(id, 'pedido', `O Marcelo pediu OUTRA opção pra próxima mensagem. ${m ? `O que ele quer diferente: ${m}` : 'Ele não disse o motivo: escreva por um ângulo diferente das que saíram, não a mesma com outras palavras.'} As que ele recusou: ${ops.map((d) => `«${d.texto}»`).join(' / ') || 'nenhuma pendente'}.`);
          toast('Pedido. A versão nova volta pra cá quando o agente terminar.', 'info');
        } else {
          const alvo = ops.filter(acionavel);
          if (alvo.length) await sb.from('disparos').update({ status: 'cancelado', erro: m ? `Rejeitada pelo Marcelo: ${m}` : 'Rejeitada pelo Marcelo' }).in('id', alvo.map((d) => d.id)).eq('status', 'rascunho');
          if (ag) { await sb.from('agentes').update({ fase: 'esperando_lead', precisa_de_voce: null }).eq('empresa_id', id); await diario(id, `Marcelo decidiu não mandar${m ? `: ${m}` : ''}`); if (m) await anotar(id, `Rejeitou «${alvo.map((d) => d.texto.slice(0, 120)).join('» e «')}»: ${m}`, 'correcao'); }
          toast('Rejeitada. Nada vai sair.');
        }
        return carregar();
      }
      case 'responder-agente': {
        const t = $('[data-resposta]', painel)?.value.trim();
        if (!t) { toast('Escreva o que você viu ou decidiu', 'erro'); return; }
        botaoCarregando(b, true);
        await anotar(id, t);
        await sb.from('agentes').update({ precisa_de_voce: null }).eq('empresa_id', id);
        await diario(id, `Marcelo respondeu: ${t}`);
        await pedirCiclo(id, 'pedido', `O Marcelo respondeu ao que você pediu: ${t}`);
        toast('O agente recebeu e vai pensar de novo', 'info');
        return carregar();
      }
      case 'resolvido':
        await sb.from('agentes').update({ precisa_de_voce: null, fase: 'esperando_lead' }).eq('empresa_id', id);
        await diario(id, 'Marcelo marcou o pedido como resolvido'); toast('Resolvido'); return carregar();
      case 'rec-continuar':
        await sb.from('agentes').update({ recomendacao: null, precisa_de_voce: null, fase: 'esperando_lead' }).eq('empresa_id', id);
        await anotar(id, 'O Marcelo mandou continuar acompanhando em vez de parar. Não recomende parar de novo sem fato novo.', 'correcao');
        await diario(id, 'Marcelo mandou continuar acompanhando');
        toast('Continua acompanhando. O agente guardou a sua decisão.'); return carregar();
      case 'rec-aprovar': case 'rec-perdido': {
        const r = ag?.recomendacao || {};
        const tipo = a === 'rec-perdido' ? 'perdido' : (r.tipo || 'geladeira');
        const dia = $('[data-rec-data]', painel)?.value;
        const volta = tipo === 'geladeira' && dia ? new Date(`${dia}T09:00:00-03:00`) : null;
        if (tipo === 'perdido' && !(await confirmar('Encerrar como perdido?', 'O agente para e o lead vai pra Perdido no funil. A memória e a conversa ficam guardadas.', { rotulo: 'Encerrar', perigo: true }))) return;
        const { error } = await sb.from('agentes').update({ status: 'encerrado', fase: tipo, recomendacao: null, precisa_de_voce: null,
          proximo_ciclo_em: volta ? volta.toISOString() : null, motivo_proximo: volta ? `Voltar depois da geladeira: ${r.resumo || ''}`.slice(0, 300) : null }).eq('empresa_id', id);
        if (error) { toast(erroAmigavel(error), 'erro'); return; }
        await sb.from('disparos').update({ status: 'cancelado', erro: 'Lead foi pra geladeira pela decisão do Marcelo' }).eq('empresa_id', id).eq('status', 'rascunho');
        const est = { geladeira: 'followup', perdido: 'perdido', ganho: 'ganho' }[tipo];
        if (est) await sb.from('empresas').update({ estagio: est, proxima_acao: volta ? 'Voltar a tentar (agente acorda sozinho)' : null, proxima_acao_em: volta ? volta.toISOString() : null }).eq('id', id);
        await diario(id, `Marcelo aprovou: ${tipo === 'geladeira' ? `geladeira até ${volta ? volta.toLocaleDateString('pt-BR', { timeZone: 'America/Bahia' }) : 'sem data'}` : tipo}`);
        toast(tipo === 'geladeira' ? `Na geladeira${volta ? `. O agente volta ${quando(volta)}` : ''}.` : tipo === 'perdido' ? 'Encerrado como perdido' : 'Marcado como ganho');
        return carregar();
      }
      case 'horario': {
        if (!dLinha) return;
        const t = await escolherHorario({ titulo: 'Mudar o dia e a hora', subtitulo: nomeDe(id, c), atual: dLinha.agendado_para });
        if (!t) return;
        const { error } = await sb.from('disparos').update({ status: 'agendado', agendado_para: t.toISOString(), lote_id: crypto.randomUUID() }).eq('id', dLinha.id).in('status', ['agendado', 'aprovado']);
        if (error) toast(erroAmigavel(error), 'erro'); else toast(`Agendada: sai ${quando(t)}`, 'info');
        return carregar();
      }
      case 'desagendar': {
        if (!dLinha) return;
        const { data, error } = await sb.from('disparos').update({ status: 'rascunho', sugerido_para: dLinha.agendado_para || dLinha.sugerido_para || null, agendado_para: null, lote_id: null, aprovado_por: null, aprovado_em: null, erro: null })
          .eq('id', dLinha.id).in('status', ['agendado', 'aprovado', 'erro']).select('id');
        if (error) toast(erroAmigavel(error), 'erro'); else if (!data?.length) toast('Tarde demais: o Farejador já pegou essa mensagem.', 'erro'); else toast('Voltou pra sua aprovação');
        return carregar();
      }
    }
  }

  /* ------------------------------ eventos ------------------------------ */
  const revisarDepois = debounce((ta) => {
    const box = ta.closest('[data-id]'); const d = box && disp.find((x) => x.id === box.dataset.id);
    const alvo = box && $('[data-revisao]', box);
    if (d && alvo) alvo.innerHTML = blocoRevisao(d, ta.value);
  }, 250);
  const revisarLivreDepois = debounce((ta) => {
    const alvo = $('[data-revisao-livre]', v); if (!alvo) return;
    const t = ta.value.trim();
    alvo.innerHTML = t ? blocoRevisao({ passo: 2, tipo: 'resposta', empresa_id: selecionado, texto: t }, t) : '';
    const wa = $('[data-abrir-wa]', v); if (wa) wa.href = linkWhats(convDe(selecionado)?.telefone, t);
  }, 250);
  v.addEventListener('input', (ev) => {
    const livre = ev.target.closest?.('[data-livre]');
    if (livre) { revisarLivreDepois(livre); return; }
    const ta = ev.target.closest?.('.rev-rascunho [data-texto]');
    if (ta) { ajustar(ta); revisarDepois(ta); }
  });
  v.addEventListener('keydown', (ev) => {
    if (ev.target.matches?.('[data-livre]') && ev.key === 'Enter' && !ev.shiftKey) { ev.preventDefault(); enviarLivre($('[data-a="enviar-livre"]', v)); }
  });
  v.addEventListener('click', (ev) => {
    const f = ev.target.closest('[data-f]');
    if (f) {
      const antes = filtro; filtro = f.dataset.f;
      $$('[data-f]', v).forEach((x) => x.classList.toggle('on', x === f));
      if ((antes === 'arquivadas') !== (filtro === 'arquivadas')) { selecionado = null; carregar(); } else { montarLeads(); desenharLista(); }
      return;
    }
    const cp = ev.target.closest('[data-copiar-txt]');
    if (cp) { copiar(cp.dataset.copiarTxt, 'Copiado'); return; }
    const g = ev.target.closest('[data-grupo]');
    if (g) {
      const k = g.dataset.grupo;
      if (fechados.has(k)) fechados.delete(k); else fechados.add(k);
      try { localStorage.setItem('hounder-caixa-fechados', JSON.stringify([...fechados])); } catch { /* sem armazenamento */ }
      desenharLista(); return;
    }
    const l = ev.target.closest('[data-lead]'); if (l) { abrir(l.dataset.lead); return; }
    const aba = ev.target.closest('[data-aba-op]');
    if (aba) {
      const raiz = $('[data-painel]', v);
      $$('[data-aba-op]', raiz).forEach((x) => { const on = x === aba; x.classList.toggle('on', on); x.setAttribute('aria-selected', on); });
      $$('.rev-rascunho', raiz).forEach((x) => { x.hidden = x.dataset.op !== aba.dataset.abaOp; });
      $$('.rev-rascunho:not([hidden]) [data-texto]', raiz).forEach(ajustar);
      const d = disp.find((x) => x.id === $('.rev-rascunho:not([hidden])', raiz)?.dataset.id);
      const bt = $('[data-a="aprovar"]', raiz); if (d && bt) bt.innerHTML = `${icone(modoDe(d).como === 'agora' ? 'enviar' : 'check')}${esc(rotuloAprovar(d))}`;
      return;
    }
    const usar = ev.target.closest('[data-usar],[data-play]');
    if (usar) {
      const ta = $('[data-livre]', v); if (!ta) return;
      ta.value = usar.dataset.usar ?? (estado.playbook.find((o) => o.id === usar.dataset.play)?.resposta || '');
      ta.focus(); revisarLivreDepois(ta); return;
    }
    const b = ev.target.closest('[data-a]'); if (b && b.dataset.a !== 'contando') acao(b);
  });
  $('[data-busca]', v).oninput = debounce((e) => { busca = e.target.value; desenharLista(); }, 200);

  /* Conexão do WhatsApp no topo (o mesmo da antiga tela Conversas) */
  async function desenharConexao() {
    const f = estado.farejador || {};
    const online = farejadorOnline();
    const st = online ? f.whatsapp_status : 'offline';
    const rot = { conectado: ['verde', `Conectado${f.whatsapp_numero ? ` · ${telefoneBonito(f.whatsapp_numero)}` : ''}`], qr: ['amarelo', 'Aguardando QR'], conectando: ['amarelo', 'Conectando…'], desconectado: ['vermelho', 'Desconectado'], desligado: ['cinza', 'WhatsApp desligado'], erro: ['vermelho', 'Erro na conexão'], offline: ['cinza', 'Farejador offline'] }[st] || ['cinza', st];
    const hoje = ocupadosNoDia(hojeBahia());
    // Desde 16/11 a Caixa é a aba única do WhatsApp: o lote e o histórico (antiga Fila) e a Mesa ficam a um clique daqui
    $('[data-conexao]', v).innerHTML = `<a class="btn sm fantasma" href="#/disparos" title="Aprovar várias de uma vez e ver o histórico de envios">${icone('lista')}Lote e histórico</a>
      <a class="btn sm fantasma" href="#/agentes" title="Diário e escritório dos agentes">${icone('robo')}Mesa</a>
      <span class="selo cinza" title="Primeiras mensagens e follow-ups enviados ou agendados hoje">${icone('enviar')}${hoje}/${LIMITE_DIA} hoje</span>
      <span class="selo ${rot[0]}"><span class="ponto ${st === 'conectado' ? 'on' : ''}"></span>${esc(rot[1])}</span>
      <button class="btn ${st === 'conectado' ? '' : 'prim'}" data-conectar>${icone(st === 'conectado' ? 'ajustes' : 'qr')}${st === 'conectado' ? 'Conexão' : 'Conectar WhatsApp'}</button>`;
    $('[data-conectar]', v).onclick = async () => (await import('./conversas.js')).modalConexao();
    const banner = $('[data-banner]', v);
    banner.innerHTML = !online ? `<div class="aviso laranja mb-16">${icone('alerta')}<div><b>O Farejador está offline.</b> Dá pra aprovar daqui, mas nada sai e nada sincroniza até ele ligar no seu PC (<code>npm run farejador</code>).</div></div>`
      : st !== 'conectado' ? `<div class="aviso laranja mb-16">${icone('qr')}<div><b>WhatsApp não conectado.</b> Conecte o número comercial pra as conversas chegarem e as mensagens saírem.</div></div>` : '';
  }

  await carregar();
  desenharConexao();
  const recarregar = debounce(carregar, 600);
  limpezas.push(ouvir('disparos', () => { recarregar(); desenharConexao(); }));
  limpezas.push(ouvir('agentes', recarregar));
  limpezas.push(ouvir('whatsapp_conversas', recarregar));
  limpezas.push(ouvir('whatsapp_mensagens', (p) => {
    const c = convDe(selecionado);
    if (!c || p.new?.conversa_id !== c.id) return;
    const box = $('[data-msgs]', v); if (!box) return;
    const existente = $(`[data-msg="${p.new.id}"]`, box);
    if (existente) existente.outerHTML = bolha(p.new);
    else { $('.caixa-proposta', box)?.insertAdjacentHTML('beforebegin', bolha(p.new)); box.scrollTop = box.scrollHeight; $('.caixa-sem-conversa', box)?.remove(); }
  }));
  limpezas.push(ouvir('farejador_status', debounce(desenharConexao, 400)));
  return () => limpezas.forEach((f) => f());
}
