// Renderiza cada .q de quadros.html em PNG e monta o MP4 com o ffmpeg (cortes secos, 30 fps, sem som).
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import path from 'path'; import fs from 'fs'; import { execFileSync } from 'child_process';
const RAIZ = 'E:/Users/hagge/Downloads/HorusOS';
const { chromium } = createRequire(path.join(RAIZ, 'package.json'))('playwright');
const pasta = process.argv[2];
const saida = path.join(pasta, 'quadros'); fs.mkdirSync(saida, { recursive: true });
const nav = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const pg = await nav.newPage({ viewport: { width: 1080, height: 1920 } });
await pg.goto(pathToFileURL(path.join(pasta, 'quadros.html')).href, { waitUntil: 'networkidle' });
await pg.evaluate(() => document.fonts.ready);
const fontes = await pg.evaluate(() => [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family));
const qs = await pg.$$('.q'); const lista = [];
for (let i = 0; i < qs.length; i++) {
  const f = path.join(saida, `q${String(i + 1).padStart(2, '0')}.png`);
  await qs[i].screenshot({ path: f });
  lista.push([f, await qs[i].getAttribute('data-dur')]);
}
await nav.close();
let txt = lista.map(([f, d]) => `file '${f.replace(/\\/g, '/')}'\nduration ${d}`).join('\n');
txt += `\nfile '${lista.at(-1)[0].replace(/\\/g, '/')}'\n`;
fs.writeFileSync(path.join(saida, 'lista.txt'), txt);
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(saida, 'lista.txt'),
  '-t', '13', '-vf', 'fps=30,format=yuv420p', '-c:v', 'libx264', '-crf', '18', '-preset', 'slow', '-movflags', '+faststart',
  path.join(pasta, 'reels-voce-nao-enjoa.mp4')]);
fs.copyFileSync(lista[1][0], path.join(pasta, 'capa-reels.png'));
console.log('quadros', lista.length, 'fontes', [...new Set(fontes)].join(', '));
