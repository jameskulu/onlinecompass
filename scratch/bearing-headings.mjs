import { readFile } from 'node:fs/promises';

function main(html) {
  const m = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  return m ? m[1] : html;
}
function text(s) {
  return s
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
function headings(html) {
  return [...main(html).matchAll(/<(h[1-3])[^>]*>([\s\S]*?)<\/\1>/gi)].map(
    (x) => `${x[1]}: ${text(x[2])}`,
  );
}
for (const p of ['dist/bearing/index.html', 'dist/fr/bearing/index.html', 'dist/es/bearing/index.html']) {
  console.log('=== ' + p + ' ===');
  console.log(headings(await readFile(p, 'utf8')).join('\n'));
}
