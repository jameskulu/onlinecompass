import { readFile } from 'node:fs/promises';

function sections(html) {
  return [...html.matchAll(/<section\b([^>]*)>([\s\S]*?)<\/section>/gi)].map((m) => {
    const attrs = m[1];
    const id = (attrs.match(/id="([^"]*)"/) || [])[1] || '';
    const txt = m[2]
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&[a-z#0-9]+;/gi, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    const heading = (txt.match(/^[^.!?]{0,100}/) || [''])[0];
    return { id, len: [...txt.replace(/\s/g, '')].length, heading };
  });
}

for (const p of ['dist/index.html', 'dist/ur/index.html', 'dist/ar/index.html', 'dist/bn/index.html']) {
  console.log('=== ' + p + ' ===');
  for (const s of sections(await readFile(p, 'utf8'))) {
    console.log(String(s.len).padStart(5), s.id.padEnd(14), s.heading.slice(0, 80));
  }
}
