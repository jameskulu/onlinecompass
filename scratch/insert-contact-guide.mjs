import { readFile, writeFile } from 'node:fs/promises';

const langs = ['', 'es', 'ja', 'fr', 'de', 'pt', 'ko', 'it', 'id', 'bn', 'tr', 'ur', 'ar'];

for (const lang of langs) {
	const file = lang ? `src/pages/${lang}/contact.astro` : 'src/pages/contact.astro';
	let src = await readFile(file, 'utf8');
	if (src.includes('ContactGuide')) {
		console.log(`skip ${file} (already present)`);
		continue;
	}
	const anchor = "import Layout from '../../layouts/Layout.astro';";
	if (!src.includes(anchor)) {
		console.log(`WARN ${file}: no Layout import`);
		continue;
	}
	src = src.replace(anchor, `${anchor}\nimport ContactGuide from '../../components/ContactGuide.astro';`);
	const target = '<div class="card-soft mt-12 p-6">';
	if (!src.includes(target)) {
		console.log(`WARN ${file}: no card-soft block`);
		continue;
	}
	src = src.replace(target, '<ContactGuide />\n\n\t\t' + target);
	await writeFile(file, src, 'utf8');
	console.log(`updated ${file}`);
}
