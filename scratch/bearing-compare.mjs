import { readFile } from 'node:fs/promises';

function textOf(html) {
  const m = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  let body = m ? m[1] : html;
  body = body.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ');
  body = body.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ');
  return [...body.replace(/\s+/g, '')].length;
}
function heads(html) {
  const m = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  const body = m ? m[1] : html;
  return [...body.matchAll(/<h[1-3][^>]*>/gi)].length;
}

const en = textOf(await readFile('dist/bearing/index.html', 'utf8'));
const enH = heads(await readFile('dist/bearing/index.html', 'utf8'));
console.log('en', en, 'h', enH);
for (const l of ['es', 'fr', 'de', 'pt', 'it', 'id', 'tr', 'ar', 'ur', 'bn', 'ja', 'ko']) {
  const h = await readFile(`dist/${l}/bearing/index.html`, 'utf8');
  const c = textOf(h);
  console.log(l.padEnd(3), c, `${Math.round((c / en) * 100)}%`, 'h', heads(h));
}
