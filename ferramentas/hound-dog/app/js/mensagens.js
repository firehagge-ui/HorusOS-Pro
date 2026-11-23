/* =============================================================================
   HOUNDER — Mensagens combinadas (16/11/2026, migração 025)
   Marcelo: "A mensagem é a mesma sincronizada com o que havia sido combinado de enviar. Eles devem estar sempre
   sincronizados. As informações do Funil, ficha do Hounder e informações do repositório sempre sincronizadas."
   Um texto só por mensagem, na tabela mensagens_combinadas. O cartão do Funil e a aba Mensagens da ficha leem e
   escrevem aqui; o Farejador regrava o MENSAGENS.md da pasta do cliente quando algo muda (farejador/mensagens.mjs).
   Nada sai sem o clique: o botão verde abre o texto exato, que ainda dá pra mexer, e só então manda.
   ============================================================================= */
import { sb, estado, quem, criarJob, farejadorOnline } from './sb.js';
import { $, esc, toast, modal, confirmar, erroAmigavel, linkWhats } from './ui.js';
import { icone } from './icones.js';

export const STATUS = { rascunho: 'Para mandar', enviada: 'Enviada', substituida: 'Substituída', descartada: 'Descartada' };
export const pendente = (m) => m.status === 'rascunho';
const ddmm = (d) => new Date(d).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', timeZone: 'America/Bahia' });
export const situacao = (m) => (m.status === 'enviada' ? `Enviada${m.enviada_em ? ` em ${ddmm(m.enviada_em)}` : ''}` : STATUS[m.status] || m.status);

export async function carregarMensagens(empresaId) {
  const { data, error } = await sb.from('mensagens_combinadas').select('*').eq('empresa_id', empresaId).order('ordem').order('criado_em');
  if (error) throw error;
  return data || [];
}
export async function salvarTexto(m, texto) {
  const { error } = await sb.from('mensagens_combinadas').update({ texto, atualizado_por: quem() }).eq('id', m.id);
  if (error) throw error;
  m.texto = texto;
}
export async function novaMensagem(campos) {
  const { data, error } = await sb.from('mensagens_combinadas').insert({ rotulo: 'Mensagem', texto: '', criado_por: quem(), ...campos }).select().single();
  if (error) throw error;
  return data;
}
export async function mudarStatus(m, status) {
  const { error } = await sb.from('mensagens_combinadas').update({ status, atualizado_por: quem() }).eq('id', m.id);
  if (error) throw error;
  m.status = status;
}

/* O texto exato, ainda editável, antes de sair. Fora das 8h às 20h avisa (mensagem de cliente à noite incomoda). */
function confirmarEnvio(emp, m, viaCelular) {
  return new Promise((resolve) => {
    let texto = null;
    const h = Number(new Date().toLocaleString('en-US', { hour: 'numeric', hour12: false, timeZone: 'America/Bahia' }));
    const tarde = h < 8 || h >= 20;
    const md = modal({
      titulo: 'Mandar esta mensagem?',
      subtitulo: viaCelular ? `Pra ${emp.nome}. Não há conversa sincronizada: abre o WhatsApp com o texto pronto.` : `Pra ${emp.nome}, pelo seu WhatsApp. ${farejadorOnline() ? 'Sai em segundos.' : 'O Farejador está desligado: sai quando ele ligar.'}`,
      icone: 'whatsapp',
      corpo: `${m.nota ? `<p class="msg-nota">${icone('info')}${esc(m.nota)}</p>` : ''}
        <textarea class="txt msg-envio" rows="6" aria-label="Texto da mensagem">${esc(m.texto)}</textarea>
        <p class="dim" style="font-size:12.5px;margin-top:8px">O que você mudar aqui fica salvo na mensagem combinada: o mapa, a ficha e a pasta do cliente mudam juntos.</p>
        ${tarde ? `<p class="msg-nota alerta">${icone('relogio')}Agora é fora do horário comercial. Se puder, mande amanhã de manhã.</p>` : ''}`,
      pe: `<button class="btn" data-fechar>Ainda não</button><button class="btn verde-cheio" data-ok>${icone('enviar')}${viaCelular ? 'Abrir no WhatsApp' : 'Mandar agora'}</button>`,
      aoFechar: () => resolve(texto),
    });
    const ta = $('textarea', md.el);
    $('[data-ok]', md.el).onclick = () => { texto = ta.value.trim(); if (!texto) { toast('A mensagem está vazia.', 'erro'); texto = null; return; } md.fechar(); };
  });
}

/** Manda a mensagem combinada. Devolve true quando saiu (ou foi aberta no celular e confirmada). */
export async function enviarMensagem(m) {
  const emp = estado.empresas.find((e) => e.id === m.empresa_id);
  if (!emp) { toast('Empresa não encontrada.', 'erro'); return false; }
  if (!pendente(m)) { toast('Esta mensagem não está mais para mandar.', 'erro'); return false; }
  const { data: conv, error } = await sb.from('whatsapp_conversas').select('id,telefone,jid').eq('empresa_id', emp.id).order('ultima_em', { ascending: false }).limit(1).maybeSingle();
  if (error) { toast(erroAmigavel(error), 'erro'); return false; }
  const texto = await confirmarEnvio(emp, m, !conv);
  if (!texto) return false;
  try {
    if (texto !== m.texto) await salvarTexto(m, texto);
    if (!conv) {
      const link = linkWhats(emp.whatsapp, texto);
      if (!link) { toast('A ficha não tem WhatsApp. Copie e mande pelo celular.', 'erro'); return false; }
      window.open(link, '_blank', 'noopener');
      if (!(await confirmar('Mandou pelo WhatsApp?', 'Confirme só depois de apertar enviar no WhatsApp. Aí a mensagem fica como enviada no mapa e na ficha.', { rotulo: 'Mandei' }))) return false;
      await sb.from('mensagens_combinadas').update({ status: 'enviada', enviada_em: new Date().toISOString(), atualizado_por: quem() }).eq('id', m.id);
    } else {
      const { data: wm, error: e1 } = await sb.from('whatsapp_mensagens').insert({ conversa_id: conv.id, direcao: 'out', texto, status: 'fila', enviado_por: quem() }).select().single();
      if (e1) throw e1;
      await criarJob('whatsapp_enviar', { mensagem_id: wm.id, texto, telefone: conv.telefone, jid: conv.jid }, { conversa_id: conv.id, empresa_id: emp.id }, 1);
      await sb.from('mensagens_combinadas').update({ status: 'enviada', enviada_em: new Date().toISOString(), whatsapp_mensagem_id: wm.id, atualizado_por: quem() }).eq('id', m.id);
      toast(farejadorOnline() ? 'Na fila do Farejador. Sai em segundos pelo seu WhatsApp.' : 'Na fila. Sai quando o Farejador ligar.');
    }
    Object.assign(m, { status: 'enviada', enviada_em: new Date().toISOString(), texto });
    return true;
  } catch (err) { toast(erroAmigavel(err), 'erro'); return false; }
}

/* Um bloco de mensagem para editar (gaveta do mapa e aba da ficha). `ondeMora` diz o cartão, quando há. */
export function htmlMensagemEditavel(m, { ondeMora = '' } = {}) {
  const viva = pendente(m);
  return `<div class="msg-comb ${m.status}" data-msg-id="${m.id}">
    <div class="msg-comb-cab"><b>${esc(m.rotulo || 'Mensagem')}</b>${m.versao > 1 ? `<span class="dim">v${m.versao}</span>` : ''}<span class="grow"></span><span class="selo ${viva ? 'laranja' : m.status === 'enviada' ? 'verde' : 'cinza'}">${esc(situacao(m))}</span></div>
    ${ondeMora ? `<small class="dim">${esc(ondeMora)}</small>` : ''}
    ${m.nota ? `<p class="msg-nota">${icone('info')}${esc(m.nota)}</p>` : ''}
    ${viva ? `<textarea class="txt msg-texto" rows="3" data-msg-texto aria-label="Texto da mensagem">${esc(m.texto)}</textarea>`
      : `<p class="msg-lido">${esc(m.texto)}</p>`}
    ${viva ? `<div class="msg-comb-pe"><button type="button" class="btn xs fantasma" data-msg-descartar>Descartar</button><span class="grow"></span><button type="button" class="btn xs" data-msg-copiar>${icone('copiar')}Copiar</button><button type="button" class="btn xs verde-cheio" data-msg-enviar>${icone('enviar')}Enviar</button></div>` : ''}
  </div>`;
}

/**
 * Liga os botões e a edição de uma lista de mensagens dentro de `raiz`. `lista()` devolve as mensagens atuais;
 * `aoMudar(m, oQue)` é chamado depois de salvar, descartar ou enviar.
 */
export function ligarEdicao(raiz, lista, aoMudar = () => {}) {
  const achar = (el) => { const id = el.closest('[data-msg-id]')?.dataset.msgId; return lista().find((x) => x.id === id); };
  const timers = new Map();
  raiz.addEventListener('input', (e) => {
    if (!e.target.matches('[data-msg-texto]')) return;
    const m = achar(e.target); if (!m) return;
    const valor = e.target.value;
    clearTimeout(timers.get(m.id));
    timers.set(m.id, setTimeout(async () => {
      try { await salvarTexto(m, valor); aoMudar(m, 'texto'); } catch (err) { toast(erroAmigavel(err), 'erro'); }
    }, 700));
  });
  raiz.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-msg-enviar],[data-msg-copiar],[data-msg-descartar]');
    if (!b) return;
    const m = achar(b); if (!m) return;
    if (b.matches('[data-msg-copiar]')) { (await import('./ui.js')).copiar(m.texto, 'Mensagem copiada'); return; }
    if (b.matches('[data-msg-descartar]')) {
      if (!(await confirmar('Descartar esta mensagem?', 'Ela sai do mapa e da ficha, e fica no histórico como descartada.', { rotulo: 'Descartar', perigo: true }))) return;
      try { await mudarStatus(m, 'descartada'); aoMudar(m, 'status'); } catch (err) { toast(erroAmigavel(err), 'erro'); }
      return;
    }
    // Texto que ainda não salvou (digitou e clicou logo em Enviar) vai junto
    const ta = b.closest('[data-msg-id]')?.querySelector('[data-msg-texto]');
    if (ta && ta.value !== m.texto) { clearTimeout(timers.get(m.id)); try { await salvarTexto(m, ta.value); } catch (err) { toast(erroAmigavel(err), 'erro'); return; } }
    if (await enviarMensagem(m)) aoMudar(m, 'enviada');
  });
}
