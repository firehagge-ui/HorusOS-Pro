// Agenda um post da Horus já aprovado pelo Marcelo: hospeda os slides (instagram/slide-NN.jpg) no Supabase,
// confere cada URL em público e grava em social_posts com status 'aprovado' e agendado_para. A rotina 'publicar'
// do Farejador posta na hora. Só rodar DEPOIS do ok do Marcelo na folha (regra da /carrossel, Passo 9).
// Uso (da raiz do repo):
//   node ferramentas/social/bin/agendar-post.mjs <pasta-do-post> "<título>" <AAAA-MM-DDTHH:MM> [objetivo] [formato]
//   a hora é da Bahia (UTC-3). Ex.: node ferramentas/social/bin/agendar-post.mjs marketing/conteudo/midia/2026-11-16/x "Título" 2026-11-19T12:00
// Nasceu em 17/11/2026 (post da Black Friday), quando o agendamento foi feito à mão.
import fs from 'node:fs'; import path from 'node:path'; import { randomUUID } from 'node:crypto';
import { q } from '../../hound-dog/lib/db.mjs';
import { hospedar, temHospedagem } from '../lib/hospedagem.mjs';
const RAIZ = 'E:/Users/hagge/Downloads/HorusOS';
const [pasta, titulo, quando, objetivo = '', formato = 'Caso real em capítulos (molde V4)'] = process.argv.slice(2);
if (!pasta || !titulo || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(quando || '')) { console.log('Uso: agendar-post.mjs <pasta> "<título>" AAAA-MM-DDTHH:MM [objetivo] [formato]'); process.exit(1); }
const abs = path.join(RAIZ, pasta);
const jpgs = fs.readdirSync(path.join(abs, 'instagram')).filter(n => /^slide-\d+\.jpg$/.test(n)).sort();
if (!jpgs.length || jpgs.length > 10) { console.log(`Precisa de 1 a 10 slides em ${pasta}/instagram (achei ${jpgs.length}).`); process.exit(1); }
if (!fs.existsSync(path.join(abs, 'legenda.md'))) { console.log('Falta a legenda.md.'); process.exit(1); }
if (!temHospedagem()) { console.log('Falta a chave do Supabase (ferramentas/social/.segredos/supabase.txt).'); process.exit(1); }
const ja = await q('select id, status from social_posts where pasta = $1', [pasta]);
if ((ja.rows ?? ja).length) { console.log('Esse post já está no banco:', JSON.stringify(ja.rows ?? ja)); process.exit(1); }
const agendado = new Date(`${quando}:00-03:00`);
if (agendado < new Date()) { console.log('A data já passou.'); process.exit(1); }
const id = randomUUID();
const arqs = jpgs.map(n => `${pasta}/instagram/${n}`);
const urls = await hospedar(arqs.map(a => path.join(RAIZ, a)), `horus/${id}`);
const segunda = new Date(agendado); segunda.setUTCDate(segunda.getUTCDate() - ((segunda.getUTCDay() + 6) % 7)); segunda.setUTCHours(3, 0, 0, 0);
const previa = fs.existsSync(path.join(abs, 'previa.json')) ? fs.readFileSync(path.join(abs, 'previa.json'), 'utf8') : '[]';
await q(`insert into social_posts (id, marca, semana, status, titulo, formato, tipo_midia, objetivo, etapa_funil, legenda, pasta, slides, previa, agendado_para, criado_por, experimento, fixar)
  values ($1,'horus',$2,'aprovado',$3,$4,$5,$6,'Atração',$7,$8,$9,$10,$11,'claude',false,false)`,
  [id, segunda.toISOString(), titulo, formato, arqs.length > 1 ? 'carrossel' : 'imagem', objetivo, fs.readFileSync(path.join(abs, 'legenda.md'), 'utf8').trim(), pasta,
   JSON.stringify(arqs.map((a, i) => ({ arquivo: a, url_publica: urls[i] }))), previa, agendado.toISOString()]);
console.log(`Agendado: ${titulo} para ${quando} (Bahia). id ${id}. ${urls.length} slides hospedados.`);
process.exit(0);
