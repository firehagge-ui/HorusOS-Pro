// Mensagens combinadas → MENSAGENS.md na pasta do cliente (16/11/2026, Marcelo: "As informações do Funil, ficha do
// Hounder e informações do repositório sempre sincronizadas").
// A tabela mensagens_combinadas (migração 025) é a fonte. Este módulo regrava <pasta_repo>/MENSAGENS.md de cada cliente
// quando alguma mensagem dele muda. Quem chama: o Farejador, de minuto em minuto (farejador/index.mjs), e o comando
// `npm run mensagens` (scripts/exportar-mensagens.mjs). O arquivo é gerado: editar o texto no Hounder, nunca aqui.
import fs from 'node:fs';
import path from 'node:path';
import { RAIZ_REPO } from './env.mjs';
import { q } from './db.mjs';

const STATUS = { rascunho: 'Para mandar', enviada: 'Enviada', substituida: 'Substituída', descartada: 'Descartada' };
const dia = (d) => new Date(d).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'America/Bahia' });

function montar(emp, ms, funis) {
  const onde = (m) => {
    const f = funis.find((x) => x.id === m.funil_id);
    const c = f?.cartoes?.find((x) => x.id === m.cartao);
    return c ? `mapa "${f.nome}", cartão "${c.titulo}"` : 'fora do mapa';
  };
  const bloco = (m) => [
    `### ${m.rotulo}${m.versao > 1 ? ` (v${m.versao})` : ''}`,
    '',
    `- **Situação:** ${STATUS[m.status] || m.status}${m.status === 'enviada' && m.enviada_em ? ` em ${dia(m.enviada_em)}` : ''}`,
    `- **Onde mora:** ${onde(m)}`,
    m.nota ? `- **Nota:** ${m.nota}` : null,
    `- **Id:** \`${m.id}\``,
    '',
    ...String(m.texto || '').split('\n').map((l) => `> ${l}`),
    '',
  ].filter((l) => l !== null).join('\n');
  const grupo = (titulo, lst) => (lst.length ? `## ${titulo}\n\n${lst.map(bloco).join('\n')}` : '');
  const pend = ms.filter((m) => m.status === 'rascunho');
  const env = ms.filter((m) => m.status === 'enviada');
  const velhas = ms.filter((m) => ['substituida', 'descartada'].includes(m.status));
  return [
    `# Mensagens combinadas: ${emp.nome}`,
    '',
    '> Arquivo gerado pelo Hounder a partir da tabela `mensagens_combinadas`. **Não edite aqui:** o texto se muda no Hounder',
    '> (ficha › aba Mensagens, ou o cartão no Funil), e este arquivo se regrava sozinho. O Claude grava e muda mensagem com',
    '> `hd_salvar_mensagem`.',
    '',
    `${pend.length} para mandar · ${env.length} enviadas · ${velhas.length} antigas ou descartadas.`,
    '',
    ...[grupo('Para mandar', pend), grupo('Enviadas', env), grupo('Versões antigas e descartadas', velhas)].filter(Boolean),
  ].join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
}

/** Regrava o MENSAGENS.md de quem tem mensagem e pasta no repositório. Devolve a lista de arquivos que mudaram. */
export async function sincronizarMensagensRepo({ empresaId = null } = {}) {
  const emps = await q(`select e.id, e.nome, e.pasta_repo from empresas e
    where e.pasta_repo is not null and exists (select 1 from mensagens_combinadas m where m.empresa_id = e.id)
    ${empresaId ? 'and e.id = $1' : ''}`, empresaId ? [empresaId] : []);
  const mudaram = [];
  for (const emp of emps) {
    const pasta = path.resolve(RAIZ_REPO, emp.pasta_repo);
    if (!pasta.startsWith(RAIZ_REPO) || !fs.existsSync(pasta)) continue;   // pasta fora do repositório ou que não existe
    const ms = await q('select * from mensagens_combinadas where empresa_id = $1 order by ordem, criado_em', [emp.id]);
    const funis = await q('select id, nome, cartoes from funis where empresa_id = $1', [emp.id]);
    const arq = path.join(pasta, 'MENSAGENS.md');
    const novo = montar(emp, ms, funis);
    const velho = fs.existsSync(arq) ? fs.readFileSync(arq, 'utf8') : '';
    if (novo !== velho) { fs.writeFileSync(arq, novo); mudaram.push(path.relative(RAIZ_REPO, arq)); }
  }
  return mudaram;
}
