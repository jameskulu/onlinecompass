import { readFile, writeFile } from 'node:fs/promises';

const langs = ['es', 'ja', 'fr', 'de', 'pt', 'ko', 'it', 'id', 'bn', 'tr', 'ur', 'ar'];

for (const lang of langs) {
	const file = `src/pages/${lang}/bearing.astro`;
	let src = await readFile(file, 'utf8');
	if (src.includes('BearingGuide')) {
		console.log(`skip ${file} (already present)`);
		continue;
	}
	const importAnchor = "import RelatedTools from '../../components/RelatedTools.astro';";
	if (!src.includes(importAnchor)) {
		console.log(`WARN ${file}: no RelatedTools import`);
		continue;
	}
	src = src.replace(
		importAnchor,
		`${importAnchor}\nimport BearingGuide from '../../components/BearingGuide.astro';`,
	);
	const target = '<RelatedTools current="/bearing/" />';
	if (!src.includes(target)) {
		console.log(`WARN ${file}: no RelatedTools component`);
		continue;
	}
	src = src.replace(target, `<BearingGuide />\n\n\t${target}`);
	await writeFile(file, src, 'utf8');
	console.log(`updated ${file}`);
}
