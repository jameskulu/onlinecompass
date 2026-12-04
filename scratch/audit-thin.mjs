import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

const sitemap = await readFile('dist/sitemap.xml', 'utf8').catch(() =>
  readFile('dist/sitemap-0.xml', 'utf8'),
);
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

// Raw character counts are not comparable across scripts. CJK languages pack
// far more meaning into each character, so a complete Japanese or Korean
// translation is naturally ~35-60% of the English character count. Rather than
// hard-coding a per-script ratio, compare each translated page to the median
// ratio for its own language: a page that falls well below the rest of its
// language is a real structural gap, not a script-density artifact.
const LOCALES = ['ja', 'ko', 'ar', 'ur', 'bn', 'es', 'fr', 'de', 'pt', 'it', 'id', 'tr'];
const LOCALE_SET = new Set(LOCALES);

const ENGLISH_FLOOR = 2500;
const OUTLIER_FACTOR = 0.72;

function mainOf(html) {
  const main = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  return main ? main[1] : html;
}

function textOf(html) {
  let body = mainOf(html);
  body = body.replace(/<script[\s\S]*?<\/script>/gi, ' ');
  body = body.replace(/<style[\s\S]*?<\/style>/gi, ' ');
  body = body.replace(/<[^>]+>/g, ' ');
  body = body.replace(/&[a-z#0-9]+;/gi, ' ');
  return body.replace(/\s+/g, ' ').trim();
}

function headingsOf(html) {
  return [...mainOf(html).matchAll(/<h[1-3][^>]*>/gi)].length;
}

async function measure(pathname) {
  const file = join('dist', pathname.replace(/^\//, ''), 'index.html');
  const fallback = join('dist', pathname.replace(/^\//, ''));
  const target = existsSync(file) ? file : fallback;
  if (!existsSync(target)) return null;
  const html = await readFile(target, 'utf8');
  const robots = (html.match(/<meta name="robots" content="([^"]*)"/i) || [])[1] || '';
  const txt = textOf(html);
  return {
    chars: [...txt.replace(/\s/g, '')].length,
    words: txt ? txt.split(/\s+/).length : 0,
    headings: headingsOf(html),
    robots,
  };
}

function englishPath(pathname) {
  const parts = pathname.split('/').filter(Boolean);
  if (parts.length && LOCALE_SET.has(parts[0])) parts.shift();
  return '/' + (parts.length ? parts.join('/') + '/' : '');
}

const cache = new Map();
async function englishMeasure(pathname) {
  if (!cache.has(pathname)) cache.set(pathname, await measure(pathname));
  return cache.get(pathname);
}

const rows = [];
for (const url of urls) {
  const pathname = new URL(url).pathname;
  const own = await measure(pathname);
  if (!own) {
    rows.push({ pathname, missing: true, robots: 'MISSING' });
    continue;
  }
  const parts = pathname.split('/').filter(Boolean);
  const lang = parts.length && LOCALE_SET.has(parts[0]) ? parts.shift() : 'en';
  const enPath = englishPath(pathname);
  const en = await englishMeasure(enPath);

  const ratio = en && en.chars > 0 ? own.chars / en.chars : 1;
  const headingGap = en ? en.headings - own.headings : 0;

  rows.push({ pathname, lang, ...own, enChars: en?.chars ?? 0, enHeadings: en?.headings ?? 0, ratio, headingGap });
}

// Median English-relative length for each language, ignoring pages whose
// English counterpart is itself thin (there is nothing meaningful to scale to).
for (const lang of LOCALES) {
  const ratios = rows
    .filter((r) => !r.missing && r.lang === lang && r.enChars >= ENGLISH_FLOOR)
    .map((r) => r.ratio)
    .sort((a, b) => a - b);
  const median = ratios.length ? ratios[Math.floor(ratios.length / 2)] : 1;
  for (const r of rows) {
    if (r.missing || r.lang !== lang) continue;
    r.median = median;
    r.reasons = [];
    if (r.enChars >= ENGLISH_FLOOR && r.ratio < median * OUTLIER_FACTOR) {
      r.reasons.push(
        `${Math.round(r.ratio * 100)}% of English (${lang} median ${Math.round(median * 100)}%, floor ${Math.round(median * OUTLIER_FACTOR * 100)}%)`,
      );
    }
    if (r.headingGap >= 2) r.reasons.push(`${r.headingGap} fewer headings than English`);
  }
}
for (const r of rows) {
  if (r.missing) continue;
  if (r.lang === 'en') {
    r.reasons = r.chars < ENGLISH_FLOOR ? [`under ${ENGLISH_FLOOR} chars`] : [];
  } else if (!r.reasons) {
    r.reasons = [];
  }
}

const thin = rows.filter((r) => !r.missing && r.reasons.length > 0);
const missing = rows.filter((r) => r.missing);

rows.sort((a, b) => (a.ratio ?? 0) - (b.ratio ?? 0));

console.log(`Total sitemap URLs: ${rows.length}`);
console.log(`Missing built pages: ${missing.length}`);
console.log(`Failing parity/thinness check: ${thin.length}`);

if (missing.length) {
  console.log('--- missing ---');
  for (const r of missing) console.log(`${r.pathname}  [${r.robots}]`);
}

console.log('--- lowest parity (against English) ---');
for (const r of rows.slice(0, 30)) {
  if (r.missing) continue;
  const pct = `${Math.round((r.ratio ?? 0) * 100)}%`.padStart(5);
  console.log(
    `${pct}  ${String(r.chars).padStart(6)} chars  h${r.headings}/${r.enHeadings}  ${r.pathname}  [${r.robots}]${
      r.reasons.length ? '  <-- ' + r.reasons.join('; ') : ''
    }`,
  );
}

if (thin.length) {
  console.log('--- failures ---');
  for (const r of thin) console.log(`${r.pathname}  [${r.robots}]  ${r.reasons.join('; ')}`);
  process.exitCode = 1;
}
