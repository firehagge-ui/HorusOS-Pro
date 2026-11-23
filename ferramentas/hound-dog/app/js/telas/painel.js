/* =============================================================================
   HOUNDER — Painel do cliente (16/11/2026)
   Marcelo: "Eu gostaria que a gente fizesse [o painel] para a Débora... Não precisa ser tão complexo, eu só gostaria
   que a gente já adiantasse algumas coisas, como por exemplo o contador do site, e o que puder adiantar logo."
   Os números do negócio do cliente moram aqui, nunca no Mapa (tela Funis):
   - o site: o contador nosso (tabela site_eventos, migração 024), sem cookie e sem dado pessoal;
   - o que se anota com data (tabela cliente_medidas): Google, Instagram e o que o cliente conta todo mês.
   O que não se mede aparece "não medido". Número nenhum é inventado.
   ============================================================================= */
import { sb, estado, ouvir, quem } from '../sb.js';
import { $, esc, brl, vazio, esqueleto, kpi, modal, toast, confirmar } from '../ui.js';
import { icone } from '../icones.js';

const DIA = 864e5;
const fmtNum = (v) => Number(v).toLocaleString('pt-BR', { maximumFractionDigits: 2 });
const dataBR = (d) => new Date(`${String(d).slice(0, 10)}T12:00:00`).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
const diaBahia = (iso) => new Date(iso).toLocaleDateString('sv-SE', { timeZone: 'America/Bahia' });

/* O que se anota à mão, com data e fonte. `grupo` decide em que bloco aparece. */
const METRICAS = {
  google_nota:            { rotulo: 'Nota no Google', grupo: 'google', fmt: (v) => `${Number(v).toFixed(1).replace('.', ',')} ★` },
  google_avaliacoes:      { rotulo: 'Avaliações no Google', grupo: 'google' },
  google_visualizacoes:   { rotulo: 'Visualizações da ficha', grupo: 'google', dica: 'Aba Desempenho, mês anterior' },
  google_interacoes:      { rotulo: 'Interações na ficha', grupo: 'google', dica: 'Ligações, rotas, cliques no site e mensagens' },
  instagram_seguidores:   { rotulo: 'Seguidores', grupo: 'instagram' },
  instagram_engajamento:  { rotulo: 'Engajamento por post', grupo: 'instagram', fmt: (v) => `${Number(v).toFixed(2).replace('.', ',')}%` },
  contatos:               { rotulo: 'Contatos novos no mês', grupo: 'negocio', dica: 'O que o cliente conta todo dia 10' },
  contatos_site:          { rotulo: 'Desses, vieram pelo site', grupo: 'negocio' },
  propostas:              { rotulo: 'Propostas enviadas no mês', grupo: 'negocio' },
  fechados:               { rotulo: 'Projetos fechados no mês', grupo: 'negocio' },
  valor_fechado_site:     { rotulo: 'Valor fechado vindo do site', grupo: 'negocio', fmt: (v) => brl(Number(v)) },
};
const formatar = (m, v) => (METRICAS[m]?.fmt || fmtNum)(v);

/* Nome legível das páginas e das origens */
function nomePagina(c) {
  if (!c || c === '/') return 'Início';
  const s = c.replace(/^\//, '').replace(/-/g, ' ');
  return s.replace(/^projeto /, 'Projeto ').replace(/^\w/, (l) => l.toUpperCase());
}
function nomeOrigem(o) {
  if (!o || o === 'direto') return 'Direto (digitou ou link salvo)';
  if (/google\./.test(o)) return 'Google';
  if (/instagram/.test(o)) return 'Instagram';
  if (/facebook|fb\./.test(o)) return 'Facebook';
  if (/whatsapp|wa\.me/.test(o)) return 'WhatsApp';
  if (/linkedin|lnkd/.test(o)) return 'LinkedIn';
  if (/chatgpt|openai/.test(o)) return 'ChatGPT';
  if (/bing\./.test(o)) return 'Bing';
  return o;
}
const TIPO_CONTATO = { whatsapp: ['WhatsApp', 'whatsapp'], instagram: ['Instagram', 'instagram'], telefone: ['Telefone', 'telefone'], email: ['E-mail', 'enviar'], google: ['Ficha do Google', 'estrela'], formulario: ['Formulário', 'lista'] };

export default async function painel(v, { params = {} } = {}) {
  let periodo = 30, empresaId = params.empresa || null, sites = [], medidas = [], eventos = [];
  const limpar = [];

  v.innerHTML = `
    <div class="cab"><div class="tt"><h1>Painel do cliente</h1><p>O site, o Google, o Instagram e o que o cliente conta todo mês. O que não se mede fica "não medido".</p></div>
      <div class="acoes"><select class="sel" data-cliente aria-label="Cliente"></select>
        <div class="segmento" data-periodo>${[[7, '7 dias'], [30, '30 dias'], [90, '90 dias']].map(([d, r]) => `<button data-d="${d}" class="${d === periodo ? 'on' : ''}">${r}</button>`).join('')}</div>
        <button class="btn prim" data-lancar>${icone('mais')}Anotar número</button></div></div>
    <div data-corpo>${esqueleto(8, 30)}</div>`;

  /* Quem tem painel: cliente ativo, quem tem contador no site e quem tem número anotado */
  async function carregarBase() {
    const [s, m] = await Promise.all([sb.from('sites').select('*'), sb.from('cliente_medidas').select('empresa_id')]);
    sites = s.data || [];
    const ids = new Set([...sites.map((x) => x.empresa_id), ...(m.data || []).map((x) => x.empresa_id),
      ...estado.empresas.filter((e) => e.relacao === 'cliente' && !e.arquivado).map((e) => e.id)]);
    const lista = estado.empresas.filter((e) => ids.has(e.id)).sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
    if (!empresaId || !ids.has(empresaId)) empresaId = sites[0]?.empresa_id || lista[0]?.id || null;
    $('[data-cliente]', v).innerHTML = lista.map((e) => `<option value="${e.id}" ${e.id === empresaId ? 'selected' : ''}>${esc(e.nome)}</option>`).join('');
  }

  async function carregar() {
    if (!v.isConnected) return;
    const corpo = $('[data-corpo]', v);
    if (!empresaId) { corpo.innerHTML = vazio('tendencia', 'Nenhum cliente com painel ainda', 'O painel aparece para cliente ativo, para quem tem o contador no site e para quem tem número anotado.'); return; }
    const desde = new Date(Date.now() - periodo * DIA).toISOString();
    const [ev, md] = await Promise.all([
      sb.from('site_eventos').select('tipo,caminho,origem,dispositivo,nova,criado_em').eq('empresa_id', empresaId).gte('criado_em', desde).order('criado_em').limit(20000),
      sb.from('cliente_medidas').select('*').eq('empresa_id', empresaId).order('medido_em').order('criado_em'),
    ]);
    if (ev.error || md.error) { corpo.innerHTML = vazio('alerta', 'Não carregou', (ev.error || md.error).message); return; }
    eventos = ev.data || []; medidas = md.data || [];
    desenhar();
  }

  function desenhar() {
    const corpo = $('[data-corpo]', v);
    const site = sites.find((s) => s.empresa_id === empresaId);
    corpo.innerHTML = `${blocoSite(site)}
      <div class="pn-grade mt-16">${blocoMedidas('google', 'Google', 'estrela')}${blocoMedidas('instagram', 'Instagram', 'instagram')}</div>
      ${blocoCaminho()}`;
  }

  /* ------------------------------ o site ------------------------------ */
  function blocoSite(site) {
    if (!site) {
      return `<section class="card">${vazio('globo', 'Sem contador no site', 'Para ligar: cadastrar o site na tabela sites (migração 024) e pôr o assets/medida.js no site do cliente, como no da Débora.')}</section>`;
    }
    const visitas = eventos.filter((e) => e.tipo === 'visita' && e.nova);
    const paginas = eventos.filter((e) => e.tipo === 'visita');
    const contatos = eventos.filter((e) => e.tipo !== 'visita');
    const whats = contatos.filter((e) => e.tipo === 'whatsapp');
    const cel = paginas.length ? Math.round(100 * paginas.filter((e) => e.dispositivo === 'celular').length / paginas.length) : null;
    const agora = visitas.filter((e) => Date.now() - new Date(e.criado_em) < 30 * 60e3).length;
    const ligado = new Date(site.criado_em);
    const pct = (a, b) => (b ? `${Math.round((100 * a) / b)}% das visitas` : 'sem visitas ainda');

    // Uma barra por dia, no horário da Bahia (desde o dia em que o contador foi ligado)
    const dias = [];
    const inicio = Math.max(Date.now() - (periodo - 1) * DIA, new Date(diaBahia(ligado) + 'T12:00:00').getTime());
    for (let t = inicio; diaBahia(new Date(t).toISOString()) <= diaBahia(new Date().toISOString()); t += DIA) dias.push(diaBahia(new Date(t).toISOString()));
    const porDia = (lst) => { const m = new Map(); for (const e of lst) { const d = diaBahia(e.criado_em); m.set(d, (m.get(d) || 0) + 1); } return m; };
    const vDia = porDia(visitas), wDia = porDia(whats);
    const max = Math.max(1, ...dias.map((d) => vDia.get(d) || 0));
    const barras = dias.map((d) => {
      const n = vDia.get(d) || 0, w = wDia.get(d) || 0;
      const dica = `${dataBR(d)}: ${n} ${n === 1 ? 'visita' : 'visitas'}${w ? `, ${w} no WhatsApp` : ''}`;
      return `<div class="pn-dia" tabindex="0" aria-label="${dica}"><span class="pn-dica">${dica}</span><span class="pn-barra ${n ? '' : 'zero'}" style="height:${n ? Math.max(4, (100 * n) / max) : 0}%"></span></div>`;
    }).join('');

    const ranking = (lst, chave, nome) => {
      const m = new Map();
      for (const e of lst) { const k = nome(e[chave]); m.set(k, (m.get(k) || 0) + 1); }
      const ord = [...m].sort((a, b) => b[1] - a[1]).slice(0, 8);
      const topo = ord[0]?.[1] || 1;
      return ord.length ? `<ol class="pn-rank">${ord.map(([k, n]) => `<li><span class="pn-rank-nome">${esc(k)}</span><span class="pn-rank-barra"><i style="width:${(100 * n) / topo}%"></i></span><b>${n}</b></li>`).join('')}</ol>` : '<p class="dim">Nada ainda neste período.</p>';
    };
    const porTipo = ranking(contatos, 'tipo', (t) => TIPO_CONTATO[t]?.[0] || t);
    const ondeClicou = ranking(contatos, 'caminho', nomePagina);

    return `<section class="card">
      <div class="card-cab pn-cab"><span class="icone-caixa sm">${icone('globo')}</span><h2 class="grow">O site · ${esc(site.dominio)}</h2>
        <a class="btn xs fantasma" href="https://${esc(site.dominio)}/#n" target="_blank" rel="noopener noreferrer" title="Abre o site e para de contar as visitas deste navegador (as suas e as do Antônio). Faça uma vez em cada aparelho.">${icone('olho')}Abrir o site sem contar</a>
        <span class="selo ${agora ? 'verde' : 'cinza'}" title="Visitas que começaram nos últimos 30 minutos">${agora ? `${agora} ${agora === 1 ? 'pessoa' : 'pessoas'} no site agora` : 'Ninguém no site agora'}</span></div>
      <div class="kpis pn-kpis">
        ${kpi({ icone: 'olho', rotulo: 'Visitas', valor: visitas.length, sub: `${periodo} dias · cada pessoa que entrou conta 1 vez por visita` })}
        ${kpi({ icone: 'lista', rotulo: 'Páginas vistas', valor: paginas.length, sub: visitas.length ? `${fmtNum(paginas.length / visitas.length)} por visita` : 'sem visitas ainda' })}
        ${kpi({ icone: 'whatsapp', rotulo: 'Cliques no WhatsApp', valor: whats.length, sub: pct(whats.length, visitas.length), cor: 'verde' })}
        ${kpi({ icone: 'telefone', rotulo: 'No celular', valor: cel === null ? '–' : `${cel}%`, sub: 'das páginas vistas' })}
      </div>
      <div class="pn-grafico" role="img" aria-label="Visitas por dia">
        <div class="pn-eixo"><span>${max}</span><span>0</span></div>
        <div class="pn-barras">${barras}</div>
      </div>
      <div class="pn-datas"><span>${dias.length ? dataBR(dias[0]) : ''}</span><span>Visitas por dia</span><span>${dias.length ? dataBR(dias[dias.length - 1]) : ''}</span></div>
      ${new Date() - ligado < periodo * DIA ? `<p class="dim pn-nota">${icone('info')}O contador foi ligado em ${ligado.toLocaleDateString('pt-BR')}. Antes disso não há número.</p>` : ''}
      <div class="pn-grade mt-16">
        <div><div class="rotulo">Páginas mais vistas</div>${ranking(paginas, 'caminho', nomePagina)}</div>
        <div><div class="rotulo">De onde vieram</div>${ranking(visitas, 'origem', nomeOrigem)}</div>
        <div><div class="rotulo">Cliques de contato</div>${porTipo}</div>
        <div><div class="rotulo">Em que página clicaram</div>${ondeClicou}</div>
      </div>
    </section>`;
  }

  /* ------------------------------ Google e Instagram (anotados) ------------------------------ */
  function serie(m) { return medidas.filter((x) => x.metrica === m); }
  function blocoMedidas(grupo, titulo, ic) {
    const ms = Object.entries(METRICAS).filter(([, d]) => d.grupo === grupo);
    const linhas = ms.map(([m, d]) => {
      const s = serie(m);
      if (!s.length) return `<div class="pn-med"><div class="pn-med-cab"><span>${esc(d.rotulo)}</span><b class="dim">não medido</b></div>${d.dica ? `<small class="dim">${esc(d.dica)}</small>` : ''}</div>`;
      const ult = s[s.length - 1], pri = s[0];
      const dif = s.length > 1 ? Number(ult.valor) - Number(pri.valor) : null;
      return `<div class="pn-med">
        <div class="pn-med-cab"><span>${esc(d.rotulo)}</span><b>${esc(formatar(m, ult.valor))}</b></div>
        <small class="dim">${dataBR(ult.medido_em)}${dif !== null && dif !== 0 ? ` · ${dif > 0 ? '+' : ''}${esc(fmtNum(dif))} desde ${dataBR(pri.medido_em)}` : ''}${ult.fonte ? ` · ${esc(ult.fonte)}` : ''}</small>
        ${s.length > 1 ? `<div class="pn-hist">${s.map((x) => `<button class="chip" data-medida="${x.id}" title="${esc(x.fonte || '')} · clique para apagar este número">${dataBR(x.medido_em)} · ${esc(formatar(m, x.valor))}</button>`).join('')}</div>` : `<div class="pn-hist"><button class="chip" data-medida="${ult.id}" title="Clique para apagar este número">${dataBR(ult.medido_em)} · ${esc(formatar(m, ult.valor))}</button></div>`}
      </div>`;
    }).join('');
    return `<section class="card"><div class="card-cab"><span class="icone-caixa sm">${icone(ic)}</span><h2 class="grow">${titulo}</h2><button class="btn xs fantasma" data-lancar="${grupo}">${icone('mais')}Anotar</button></div>${linhas}</section>`;
  }

  /* ------------------------------ o caminho do site até o contrato ------------------------------
     As cinco perguntas do funil (feedback de 16/11): o passo medido pelo contador e os passos que o cliente conta. */
  function blocoCaminho() {
    const visitas = eventos.filter((e) => e.tipo === 'visita' && e.nova).length;
    const whats = eventos.filter((e) => e.tipo === 'whatsapp').length;
    const ult = (m) => { const s = serie(m); return s.length ? s[s.length - 1] : null; };
    const passos = [
      ['Visitas no site', visitas, `${periodo} dias, contador`],
      ['Cliques no WhatsApp', whats, `${periodo} dias, contador`],
      ...['contatos_site', 'propostas', 'fechados'].map((m) => { const u = ult(m); return [METRICAS[m].rotulo.replace(' no mês', ''), u ? Number(u.valor) : null, u ? `mês de ${dataBR(u.medido_em)}, contado` : 'a cliente conta todo dia 10']; }),
    ];
    const valor = ult('valor_fechado_site');
    return `<section class="card mt-16">
      <div class="card-cab"><span class="icone-caixa sm">${icone('tendencia')}</span><h2 class="grow">Do site ao contrato</h2><button class="btn xs fantasma" data-lancar="negocio">${icone('mais')}Anotar o mês</button></div>
      <div class="pn-caminho">${passos.map(([r, n, sub], i) => `${i ? `<span class="pn-seta" aria-hidden="true">${icone('setad')}</span>` : ''}<div class="pn-passo ${n === null ? 'falta' : ''}"><small>${esc(r)}</small><b>${n === null ? 'não medido' : esc(fmtNum(n))}</b><small class="dim">${esc(sub)}</small></div>`).join('')}</div>
      <p class="dim pn-nota">${icone('info')}${valor ? `Valor fechado vindo do site: ${esc(brl(Number(valor.valor)))} (${dataBR(valor.medido_em)}). 10% disso: ${esc(brl(Number(valor.valor) * 0.1))}.` : 'Os contatos, as propostas e os projetos fechados vêm do que o cliente conta todo dia 10. O clique no WhatsApp mostra a intenção; quem conversou de fato ela confirma.'}</p>
    </section>`;
  }

  /* ------------------------------ anotar e apagar número ------------------------------ */
  function lancar(grupo) {
    const hoje = new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Bahia' });
    const opcoes = Object.entries(METRICAS).filter(([, d]) => !grupo || d.grupo === grupo)
      .map(([m, d]) => `<option value="${m}">${esc(d.rotulo)}</option>`).join('');
    const nome = estado.empresas.find((e) => e.id === empresaId)?.nome || '';
    const m = modal({
      titulo: 'Anotar número', subtitulo: nome, icone: 'tendencia',
      corpo: `<div>
        <label class="campo"><span class="lbl">O quê</span><select class="sel" data-m>${opcoes}</select></label>
        <div class="pn-form-linha"><label class="campo"><span class="lbl">Número</span><input class="inp" data-v inputmode="decimal" placeholder="13 ou 4,9"></label>
          <label class="campo"><span class="lbl">Data da medida</span><input class="inp" type="date" data-d value="${hoje}"></label></div>
        <label class="campo"><span class="lbl">De onde veio</span><input class="inp" data-f placeholder="Ficha do Google, contado pela cliente, conta do Instagram"></label>
      </div>`,
      pe: `<button class="btn" data-fechar>Cancelar</button><button class="btn prim" data-salvar>${icone('check')}Salvar</button>`,
    });
    $('[data-fechar]', m.pe).onclick = () => m.fechar();
    $('[data-salvar]', m.pe).onclick = async () => {
      const valor = Number(String($('[data-v]', m.corpo).value).replace(/\./g, '').replace(',', '.'));
      if (!$('[data-v]', m.corpo).value.trim() || Number.isNaN(valor)) { toast('Escreva o número', 'erro'); return; }
      const { error } = await sb.from('cliente_medidas').insert({ empresa_id: empresaId, metrica: $('[data-m]', m.corpo).value, valor,
        medido_em: $('[data-d]', m.corpo).value || hoje, fonte: $('[data-f]', m.corpo).value.trim() || null, criado_por: quem() });
      if (error) { toast(error.message, 'erro'); return; }
      m.fechar(); toast('Número anotado'); carregar();
    };
  }
  async function apagar(id) {
    const x = medidas.find((y) => y.id === id); if (!x) return;
    if (!(await confirmar('Apagar este número?', `${METRICAS[x.metrica]?.rotulo || x.metrica}: ${formatar(x.metrica, x.valor)} em ${dataBR(x.medido_em)}.`, { rotulo: 'Apagar', perigo: true }))) return;
    const { error } = await sb.from('cliente_medidas').delete().eq('id', id);
    if (error) { toast(error.message, 'erro'); return; }
    toast('Apagado'); carregar();
  }

  /* ------------------------------ eventos da tela ------------------------------ */
  v.addEventListener('click', (ev) => {
    const p = ev.target.closest('[data-periodo] button');
    if (p) { periodo = Number(p.dataset.d); v.querySelectorAll('[data-periodo] button').forEach((b) => b.classList.toggle('on', b === p)); carregar(); return; }
    const l = ev.target.closest('[data-lancar]'); if (l) { lancar(l.dataset.lancar || ''); return; }
    const md = ev.target.closest('[data-medida]'); if (md) { apagar(md.dataset.medida); }
  });
  $('[data-cliente]', v).addEventListener('change', (ev) => { empresaId = ev.target.value; history.replaceState(null, '', `#/painel?empresa=${empresaId}`); carregar(); });

  // Ao vivo: visita nova no site ou número anotado em outra tela redesenha sozinho
  let espera = null;
  const pedir = (p) => { if ((p.new || p.old)?.empresa_id !== empresaId) return; clearTimeout(espera); espera = setTimeout(carregar, 600); };
  limpar.push(ouvir('site_eventos', pedir), ouvir('cliente_medidas', pedir));
  const relogio = setInterval(() => { if (document.visibilityState === 'visible') carregar(); }, 5 * 60e3);

  await carregarBase();
  await carregar();
  return () => { limpar.forEach((f) => f()); clearInterval(relogio); clearTimeout(espera); };
}
