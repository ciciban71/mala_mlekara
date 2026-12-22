// Проверава изграђен сајт пре објављивања: везе, слике и тежину прве посете.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const GRANICA_KB = 1000;
const dist = 'dist';
const base = (process.env.BASE_PATH ?? '/mala_mlekara').replace(/\/$/, '');
const html = readFileSync(join(dist, 'index.html'), 'utf8');
const greske = [];

const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
const linkovi = [...html.matchAll(/\s(?:href|src|poster)="([^"]+)"/g)].map((m) => m[1]);
const srcset = [...html.matchAll(/\ssrcset="([^"]+)"/g)].flatMap((m) => m[1].split(',').map((s) => s.trim().split(/\s+/)[0]));

for (const l of new Set([...linkovi, ...srcset])) {
  if (l === '#') greske.push('Празна веза: #');
  else if (l.startsWith('#')) {
    if (!ids.has(l.slice(1))) greske.push(`Веза води на непостојећи део: ${l}`);
  } else if (l.startsWith('/')) {
    if (base && !l.startsWith(`${base}/`)) greske.push(`Путања без основе ${base}: ${l}`);
    else if (!existsSync(join(dist, decodeURI(l.slice(base.length).split(/[?#]/)[0])))) greske.push(`Недостаје датотека: ${l}`);
  }
}

for (const [img] of html.matchAll(/<img\b[^>]*>/g)) {
  if (!/\salt(=|\s|>)/.test(img)) greske.push(`Слика без описа: ${img.slice(0, 90)}`);
}

// Прегледачи одбију animation са именом временске линије, па анимација при скроловању тихо стане.
const stilovi = readdirSync(join(dist, '_assets')).filter((f) => f.endsWith('.css')).map((f) => readFileSync(join(dist, '_assets', f), 'utf8'));
for (const [a] of [html, ...stilovi].join('\n').matchAll(/[{;]animation:[^;}]*\s--[^;}]*/g)) greske.push(`Неисправна анимација: ${a.slice(1)}`);

// Највећа величина сваке слике, плус фонтови, стилови и скрипте. Видео се учитава тек на притисак.
const kb = (put) => {
  const f = join(dist, decodeURI(put.slice(base.length)));
  return existsSync(f) ? statSync(f).size / 1024 : 0;
};
let ukupno = Buffer.byteLength(html) / 1024;
for (const [img] of html.matchAll(/<img\b[^>]*>/g)) {
  const izvori = [img.match(/\ssrc="([^"]+)"/)?.[1], ...(img.match(/\ssrcset="([^"]+)"/)?.[1].split(',').map((s) => s.trim().split(/\s+/)[0]) ?? [])].filter(Boolean);
  ukupno += Math.max(...izvori.map(kb));
}
for (const l of new Set([...html.matchAll(/(?:href|src)="([^"]+\.(?:css|js))"|url\("?([^")]+\.woff2)"?\)/g)].map((m) => m[1] ?? m[2]))) ukupno += kb(l);
if (ukupno > GRANICA_KB) greske.push(`Страница је претешка: ${Math.round(ukupno)} KB (граница ${GRANICA_KB} KB)`);

console.log(`Тежина странице без видеа: највише ${Math.round(ukupno)} KB`);
if (greske.length) {
  console.error(greske.map((g) => `✗ ${g}`).join('\n'));
  process.exit(1);
}
console.log('✓ Све везе и слике су у реду');
