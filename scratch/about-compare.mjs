import { readFile } from 'node:fs/promises';

function about(html) {
  const m = html.match(/<section id="about"[^>]*>([\s\S]*?)<\/section>/i);
  if (!m) return '';
  return m[1]
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const en = about(await readFile('dist/index.html', 'utf8'));
console.log('EN', en.length, 'chars');
for (const l of ['es', 'de', 'tr', 'ar', 'ur', 'ja', 'ko']) {
  const t = about(await readFile(`dist/${l}/index.html`, 'utf8'));
  console.log(l, t.length, 'chars', `${Math.round((t.length / en.length) * 100)}%`);
}
