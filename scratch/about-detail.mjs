import { readFile } from 'node:fs/promises';

function about(html) {
  const m = html.match(/<section id="about"[^>]*>([\s\S]*?)<\/section>/i);
  if (!m) return [];
  return [...m[1].matchAll(/<(h[1-4]|p|li)[^>]*>([\s\S]*?)<\/\1>/gi)].map((x) => {
    const text = x[2].replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();
    return `${x[1]}: ${text}`;
  });
}
for (const p of ['dist/index.html', 'dist/ur/index.html']) {
  console.log('=== ' + p + ' ===');
  for (const line of about(await readFile(p, 'utf8'))) console.log(line);
}
