// Leva os dois mapas do protótipo (prototipos/funis/js/dados.js) para a tabela funis, já como cartões vivos:
// ícone do canal em cada cartão, tarefas ligadas pelo id (o estado vem do banco), automações ligadas pela chave do
// catálogo (app/js/automacoes.js) e estágios da esteira contados ao vivo. Rodar uma vez:
//   node scripts/semear-funis.mjs            (pula mapa que já existe)
//   node scripts/semear-funis.mjs --refazer  (apaga e grava de novo os dois mapas: perde o que foi mexido na tela)
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { RAIZ_HD } from '../lib/env.mjs';
import { db, fecharDb } from '../lib/db.mjs';

const REFAZER = process.argv.includes('--refazer');
const DEBORA_ID = '95fc7889-3564-4d15-beca-dc9a042dcf13';

// O protótipo grava tudo em window: roda o arquivo num contexto isolado e lê os objetos
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(`${fs.readFileSync(path.join(RAIZ_HD, 'prototipos', 'funis', 'js', 'dados.js'), 'utf8')}\n;window.__D = DEBORA; window.__A = AQUISICAO;`, ctx);
const DEBORA = structuredClone(ctx.window.__D);
const AQUISICAO = structuredClone(ctx.window.__A);

/* Ícone de cada cartão (marca ou genérico, ver CANAIS em app/js/telas/funis.js) */
const CANAL = {
  // Débora
  fechou: 'contrato', site: 'site', google: 'googlemaps', m_aval: 'whatsapp', avaliacoes: 'estrela', responder: 'googlemaps',
  a_medir: 'google', a_semana: 'googlemaps', o_google: 'googlemaps', o_anuncio: 'googleads', conversao: 'site', m_form: 'whatsapp',
  form: 'formulario', a_contato: 'formulario', o_corretores: 'pessoa', historias: 'whatsapp', paginas: 'site', contrato: 'contrato',
  o_dez: 'dinheiro', a_projeto: 'dinheiro', case: 'estrela', refs: 'instagram', m_fotos: 'whatsapp', acervo: 'fotos',
  plano_ant: 'pessoa', m_proposta: 'whatsapp', semana: 'instagram', d_posts: 'instagram', o_insta: 'instagram',
  medir90: 'instagram', o_video: 'video', p_gratis: 'instagram', p_mes: 'instagram',
  // Aquisição
  busca: 'googlemaps', novo: 'hounder', qualif: 'hounder', abordado: 'hounder', conversando: 'whatsapp', reuniao: 'agenda',
  proposta: 'documento', negoc: 'contrato', ganho: 'dinheiro', a_onboard: 'contrato', a_lote: 'claude', a_invest: 'claude',
  m_abertura: 'whatsapp', a_envio: 'whatsapp', a_aviso: 'whatsapp', a_follow: 'claude', a_leitura: 'claude', a_auto: 'whatsapp',
  a_lembrete: 'agenda', a_proposta: 'documento', frio: 'hounder', perdido: 'hounder', a_perdido: 'hounder',
};
/* Automação ligada ao que roda de verdade (chaves de app/js/automacoes.js) */
const AUTO = {
  busca: 'job:buscar', a_lote: 'job:montar_lote', a_invest: 'job:investigar', a_envio: 'envio', a_aviso: 'aviso',
  a_follow: 'followup', a_leitura: 'leitura', a_auto: 'resposta_auto', a_lembrete: 'lembretes', a_proposta: 'job:proposta',
  a_perdido: 'perdido', a_medir: 'repetir', a_semana: 'repetir',
};
/* Estágio da esteira que o cartão conta ao vivo */
const ESTAGIO = { novo: 'novo', qualif: 'qualificado', abordado: 'abordado', conversando: 'conversando', reuniao: 'reuniao', proposta: 'proposta', negoc: 'negociacao', ganho: 'ganho', frio: 'followup', perdido: 'perdido' };
/* O que é cada oferta no funil */
const OFERTA = { o_dez: 'principal', o_insta: 'recorrencia', o_google: 'upsell', o_anuncio: 'upsell', o_video: 'upsell', o_corretores: 'cross', case: 'outro' };
/* Entrega que está no ar */
const NO_AR = { site: 'No ar', google: 'No ar' };

const q = async (s, p) => (await db().query(s, p)).rows;

async function tarefasDo(c) {
  const ids = new Set();
  for (const pre of String(c.fonte || '').match(/\b[0-9a-f]{8}\b/g) || []) {
    const r = await q("select id from tarefas where left(id::text, 8) = $1", [pre]);
    if (r.length === 1) ids.add(r[0].id);
  }
  const sobra = [];
  for (const t of c.tarefas || []) {
    const r = await q("select id from tarefas where titulo ilike $1 order by criado_em desc limit 2", [`${t.titulo.slice(0, 48).replace(/[%_]/g, '')}%`]);
    if (r.length >= 1) ids.add(r[0].id); else sobra.push(t);
  }
  return { ids: [...ids], sobra };
}

async function preparar(f) {
  const estagios = new Set((await q('select id from estagios')).map((r) => r.id));
  const cartoes = [];
  for (const c0 of f.cartoes) {
    const c = { ...c0 };
    if (CANAL[c.id]) c.canal = CANAL[c.id];
    if (AUTO[c.id]) c.auto = AUTO[c.id];
    if (ESTAGIO[c.id] && estagios.has(ESTAGIO[c.id])) { c.estagio = ESTAGIO[c.id]; delete c.num; }
    if (OFERTA[c.id]) c.oferta = OFERTA[c.id];
    if (NO_AR[c.id]) c.ativo = NO_AR[c.id];
    if (c.id === 'm_abertura') { c.vivo = 'aprovar'; delete c.num; }
    const { ids, sobra } = await tarefasDo(c);
    if (ids.length) c.tarefas_ids = ids;
    if (sobra.length) c.tarefas = sobra; else delete c.tarefas;
    delete c.atraso;   // o atraso agora vem da tarefa, ao vivo
    cartoes.push(c);
  }
  return cartoes;
}

async function gravar(f, empresaId, modelo, descricao) {
  const ja = await q('select id from funis where nome = $1 and empresa_id is not distinct from $2', [f.nome, empresaId]);
  if (ja.length && !REFAZER) { console.log(`= ${f.nome}: já existe (${ja[0].id}), pulei`); return; }
  if (ja.length) await q('delete from funis where id = $1', [ja[0].id]);
  const cartoes = await preparar(f);
  const r = await q(
    `insert into funis (empresa_id, nome, modelo, descricao, faixas, cartoes, ligacoes, ordem, atualizado_por)
     values ($1, $2, $3, $4, $5, $6, $7, $8, 'Claude') returning id`,
    [empresaId, f.nome, modelo, descricao, JSON.stringify(f.faixas || []), JSON.stringify(cartoes), JSON.stringify(f.ligacoes), empresaId ? 1 : 10],
  );
  const vivas = cartoes.filter((c) => c.tarefas_ids).reduce((a, c) => a + c.tarefas_ids.length, 0);
  console.log(`+ ${f.nome}: ${r[0].id} · ${cartoes.length} cartões, ${f.ligacoes.length} ligações, ${vivas} tarefas ligadas, ${cartoes.filter((c) => c.auto).length} automações ligadas`);
}

await gravar(DEBORA, DEBORA_ID, 'cliente', 'Do sim em diante: o que a Horus entrega, o que espera de quem, e onde ganha.');
await gravar(AQUISICAO, null, 'aquisicao', 'Do negócio achado no Maps até o sim.');
await fecharDb();
