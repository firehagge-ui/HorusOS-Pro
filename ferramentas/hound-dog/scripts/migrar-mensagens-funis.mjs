// Passa as mensagens que moravam dentro dos cartões dos mapas (funis.cartoes[].mensagens) para a tabela
// mensagens_combinadas (migração 025) e tira a cópia do cartão. Roda uma vez; rodar de novo não duplica (cartão sem
// `mensagens` é pulado). 16/11/2026.
// Débora: corrige o que o cartão dizia contra o WhatsApp sincronizado e a v5 da ficha (a v4 do pedido das fotos nunca
// saiu; a semana grátis e a proposta do Instagram vão na ligação do contrato).
import { db, fecharDb } from '../lib/db.mjs';

const DEBORA = '55a3a88b-f16f-4111-904f-103c2d78a207';
const ATIV = { v1form: 'cfcaeac9-6158-4ed7-849a-535088cb5ee4', v1insta: '975840b4-4368-474b-b864-872f8a330a8a', v3: 'da5abe6b-953a-4faf-9126-ec31659b6a30', v4: '93d8f0f9-13be-4a22-8816-80cab798b002', v5: 'e5ff6da9-7750-4eed-98f8-26ac350c72a4' };
const quando = (s) => { const m = /(\d{2})\/(\d{2})/.exec(s || ''); return m ? `2026-${m[2]}-${m[1]}T12:00:00-03:00` : null; };

const funis = (await db().query('select id, empresa_id, cartoes from funis')).rows;
let n = 0;
for (const f of funis) {
  if (!f.empresa_id) continue;   // mapa da Horus: não tem pra quem mandar
  let mudou = false;
  for (const c of f.cartoes) {
    if (!Array.isArray(c.mensagens)) continue;
    for (const [i, m] of c.mensagens.entries()) {
      const enviada = /^Enviada/.test(m.situacao || '');
      let status = enviada ? 'enviada' : 'rascunho', nota = enviada ? null : (m.situacao || null), atividade = null, versao = 1;
      if (f.id === DEBORA) {
        if (c.id === 'm_fotos') { status = 'substituida'; versao = 4; atividade = ATIV.v4; nota = 'Nunca saiu: não aparece no WhatsApp sincronizado (o cartão dizia "enviada em 13/11"). Substituída pela v5 de 16/11.'; }
        if (c.id === 'm_proposta') { versao = 3; atividade = ATIV.v3; nota = 'Vai na ligação do contrato (v5 de 16/11), não por mensagem. O percentual se combina falando (decisão de 04/11).'; }
        if (c.id === 'semana') { status = 'substituida'; atividade = ATIV.v1insta; nota = 'Nunca saiu. A semana grátis entra na proposta do Instagram, que vai na ligação do contrato (v5 de 16/11).'; }
        if (['m_form', 'avaliacoes', 'o_corretores'].includes(c.id)) atividade = ATIV.v1form;
      }
      await db().query(`insert into mensagens_combinadas (empresa_id, funil_id, cartao, rotulo, texto, ordem, versao, status, nota, atividade_id, enviada_em, criado_por)
        values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,'Claude')`,
        [f.empresa_id, f.id, c.id, m.rotulo || 'Mensagem', m.texto || '', i + 1, versao, status, nota, atividade, enviada ? quando(m.situacao) : null]);
      n++;
    }
    delete c.mensagens;
    mudou = true;
  }
  if (f.id === DEBORA) {
    // A v5 (16/11) é a que vale pro pedido das fotos: duas mensagens, a segunda logo depois, e o cartão volta pra sua vez
    const card = f.cartoes.find((c) => c.id === 'm_fotos');
    const ja = (await db().query("select 1 from mensagens_combinadas where funil_id = $1 and cartao = 'm_fotos' and versao = 5", [f.id])).rowCount;
    if (card && !ja) {
      const v5 = (await db().query('select descricao from atividades where id = $1', [ATIV.v5])).rows[0].descricao;
      const m1 = /mensagem 1: ([\s\S]*?)\n\nMensagem 2/.exec(v5)[1].trim();
      const m2 = /Mensagem 2, logo depois: ([\s\S]*?)\n\nPor quê/.exec(v5)[1].trim();
      await db().query(`insert into mensagens_combinadas (empresa_id, funil_id, cartao, rotulo, texto, ordem, versao, status, nota, atividade_id, criado_por) values
        ($1,$2,'m_fotos','Mensagem 1: pedido das fotos',$3,2,5,'rascunho',null,$5,'Claude'),
        ($1,$2,'m_fotos','Mensagem 2: convite pra ligação, logo depois',$4,3,5,'rascunho','Antes de mandar, troque "amanhã às 10h ou quarta às 16h" pelos horários livres na sua agenda.',$5,'Claude')`,
        [f.empresa_id, f.id, m1, m2, ATIV.v5]);
      n += 2;
      card.titulo = 'Pedido das fotos e convite pra ligação';
      card.estado = 'voce';
      card.linha = 'As fotos dos apartamentos e 20 minutos de ligação pra mostrar o Instagram e passar o contrato.';
      mudou = true;
    }
  }
  if (mudou) await db().query('update funis set cartoes = $1, atualizado_por = $2 where id = $3', [JSON.stringify(f.cartoes), 'Claude', f.id]);
}
const r = (await db().query("select cartao, rotulo, status, versao from mensagens_combinadas order by funil_id, cartao, ordem")).rows;
console.log(`${n} mensagens passadas para a tabela:`);
for (const x of r) console.log(`  ${x.cartao} · v${x.versao} · ${x.status} · ${x.rotulo}`);
await fecharDb();
