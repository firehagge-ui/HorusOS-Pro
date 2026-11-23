/* =============================================================================
   HOUNDER — Automações: tudo o que roda sozinho na Horus, com o estado AO VIVO (16/11/2026).
   Fica ao lado dos Funis (o lugar "Funis" tem as abas Mapas e Automações). O catálogo e a leitura do estado moram em
   app/js/automacoes.js; o cartão de automação do Mapa usa a mesma chave. Ligar e desligar: Ajustes.
   ============================================================================= */
import { sb, estado, ouvir, farejadorOnline } from '../sb.js';
import { $, esc, debounce, vazio } from '../ui.js';
import { icone } from '../icones.js';
import { AUTOMACOES, carregarVivo, estadoAoVivo } from '../automacoes.js';

const NOME_CHIP = { rodando: 'Rodando agora', ligada: 'Ligada', desligada: 'Desligada', botao: 'Você aperta', restrita: 'Só com etiqueta', parada: 'Parada', falta: 'Não existe' };

export default async function automacoes(v) {
  v.innerHTML = `
    <div class="cab"><div class="tt"><h1>O que roda sozinho</h1><p>Cada automação da Horus, se está ligada, se está rodando agora e quando rodou. Ligar e desligar fica em <a href="#/ajustes" style="color:var(--accent-2)">Ajustes</a>.</p></div></div>
    <div class="kpis" data-topo></div>
    <div data-corpo>${vazio('raio', 'Lendo o estado das automações…')}</div>`;

  let mapas = [];
  async function carregar() {
    if (!v.isConnected) return;
    const [vivo, f, ultimos, envio] = await Promise.all([
      carregarVivo(),
      sb.from('funis').select('nome,cartoes').eq('arquivado', false),
      sb.from('jobs').select('tipo,status,concluido_em,criado_em').in('status', ['concluido', 'erro']).order('criado_em', { ascending: false }).limit(300),
      // O envio do Disparos não passa pela fila de pedidos: a última vez dele é o último disparo enviado
      sb.from('disparos').select('enviado_em').eq('status', 'enviado').not('enviado_em', 'is', null).order('enviado_em', { ascending: false }).limit(1),
    ]);
    mapas = f.data || [];
    desenhar(vivo, ultimos.data || [], envio.data?.[0]?.enviado_em || null);
  }

  function desenhar(vivo, ultimos, ultimoEnvio) {
    const online = farejadorOnline();
    const wa = estado.farejador?.whatsapp_status || 'desligado';
    const lista = Object.keys(AUTOMACOES).map((k) => ({ k, a: AUTOMACOES[k], s: estadoAoVivo(k, vivo) }));
    const conta = (e) => lista.filter((x) => x.s.estado === e).length;
    $('[data-topo]', v).innerHTML = [
      ['Farejador', online ? 'Ligado' : 'Desligado', online ? 'verde' : 'vermelho', online ? 'no PC do Marcelo' : 'npm run farejador'],
      ['WhatsApp', wa === 'conectado' ? 'Conectado' : wa, wa === 'conectado' ? 'verde' : 'amarelo', estado.farejador?.whatsapp_numero ? 'o número do Farejador' : ''],
      ['Rodando agora', String(conta('rodando')), conta('rodando') ? 'azul' : '', `${vivo.jobs.filter((j) => j.status === 'fila').length} pedidos na fila`],
      ['Ligadas', String(conta('ligada') + conta('restrita')), 'azul', `${conta('desligada')} desligadas`],
      ['Paradas', String(conta('parada')), conta('parada') ? 'vermelho' : '', conta('parada') ? 'esperando o Farejador ou o WhatsApp' : 'nenhuma'],
    ].map(([r, val, cor, sub]) => `<div class="kpi ${cor}"><div class="kl">${esc(r)}</div><div class="kv" style="font-size:22px">${esc(val)}</div>${sub ? `<div class="ks">${esc(sub)}</div>` : ''}</div>`).join('');

    const quando = (d) => new Date(d).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit', timeZone: 'America/Bahia' });
    const ultimaDoJob = (a, k) => {
      if (k === 'envio') return ultimoEnvio ? `Último envio: ${quando(ultimoEnvio)}` : 'Nenhum envio registrado';
      if (!a.jobs) return '';
      const j = ultimos.find((x) => a.jobs.includes(x.tipo));
      return j ? `Última vez: ${new Date(j.concluido_em || j.criado_em).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit', timeZone: 'America/Bahia' })}${j.status === 'erro' ? ' (deu erro)' : ''}` : 'Ainda não rodou nos últimos pedidos';
    };
    const ondeAparece = (k) => mapas.filter((m) => (m.cartoes || []).some((c) => c.auto === k)).map((m) => m.nome);
    const grupos = [...new Set(lista.map((x) => x.a.grupo))];
    $('[data-corpo]', v).innerHTML = grupos.map((g) => `
      <section class="mb-16"><h2 style="margin:18px 0 10px;font-family:var(--mono);font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--txt-3)">${esc(g)}</h2>
        <div class="card" style="padding:0;overflow:hidden">${lista.filter((x) => x.a.grupo === g).map(({ k, a, s }) => {
          const mapasAqui = ondeAparece(k);
          return `<article class="aut-linha" style="display:grid;grid-template-columns:150px minmax(0,1.5fr) minmax(0,1fr);gap:16px;align-items:start;padding:14px 16px;border-top:1px solid var(--line)">
            <div><span class="aut-chip ${esc(s.estado)}">${esc(NOME_CHIP[s.estado] || s.rotulo)}</span></div>
            <div><h3 style="margin:0;font-size:15.5px;line-height:1.25${s.estado === 'desligada' ? ';color:var(--txt-2)' : ''}">${esc(s.nome)}</h3><p style="margin:3px 0 0;font-size:13.5px;color:var(--txt-2)">${esc(s.faz || '')}</p>
              ${mapasAqui.length ? `<p style="margin:6px 0 0;font-size:12.5px;color:var(--txt-3);display:flex;align-items:center;gap:6px">${icone('quadros')}<span>No mapa: ${esc(mapasAqui.join(', '))}</span></p>` : ''}</div>
            <dl style="margin:0;font-size:13.5px"><dt class="aut-dt">Quando roda</dt><dd style="margin:1px 0 6px">${esc(s.quando || '')}</dd>
              <dt class="aut-dt">Agora</dt><dd style="margin:1px 0 6px;color:var(--txt-2)">${esc(s.detalhe || '')}${(a.jobs || k === 'envio') && s.estado !== 'rodando' ? `<br><small style="color:var(--txt-3)">${esc(ultimaDoJob(a, k))}</small>` : ''}</dd>
              <dt class="aut-dt">Usa o Claude</dt><dd style="margin:1px 0 0">${esc(s.claude || 'não')}</dd></dl>
          </article>`;
        }).join('')}</div></section>`).join('')
      + `<p class="dim mt-12" style="font-size:13px">Automação nova nasce como cartão "Quando... Então..." no mapa do cliente, e o Claude constrói no Farejador, uma por vez. Nenhuma mensagem sai sem a sua aprovação.</p>`;
  }

  await carregar();
  const rec = debounce(carregar, 700);
  const tiras = ['jobs', 'social_rotinas', 'farejador_status', 'config', 'funis'].map((t) => ouvir(t, rec));
  const relogio = setInterval(() => { if (v.isConnected) carregar(); }, 60000);
  return () => { tiras.forEach((t) => t()); clearInterval(relogio); };
}
