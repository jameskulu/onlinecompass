import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(p)));
    else if (/^(privacy|terms)\.astro$/.test(entry.name)) out.push(p);
  }
  return out;
}

const files = await walk('src/pages');
let changed = 0;
for (const file of files) {
  let src = await readFile(file, 'utf8');
  if (/\bnoindex\b/.test(src)) continue;
  const next = src.replace(
    /(\tpath="[^"]*\/(?:privacy|terms)\/")(\r?\n)(>)/,
    (m, p1, nl, gt) => `${p1}${nl}\tnoindex${nl}${gt}`,
  );
  if (next !== src) {
    await writeFile(file, next, 'utf8');
    changed++;
    console.log('updated', file);
  } else {
    console.log('NO MATCH', file);
  }
}
console.log('done', changed, 'of', files.length);
