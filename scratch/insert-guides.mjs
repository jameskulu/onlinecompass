import { readFile, writeFile } from 'node:fs/promises';

const langs = ['es', 'ja', 'fr', 'de', 'pt', 'ko', 'it', 'id', 'bn', 'tr', 'ur', 'ar'];
const jobs = [
	{ page: 'qibla', component: 'QiblaCityTable' },
	{ page: 'sun', component: 'SunGlossary' },
	{ page: 'location', component: 'LocationElevation' },
];

for (const { page, component } of jobs) {
	for (const lang of langs) {
		const file = `src/pages/${lang}/${page}.astro`;
		let src = await readFile(file, 'utf8');
		if (src.includes(component)) {
			console.log(`skip ${file} (already present)`);
			continue;
		}
		const anchor = "import RelatedTools from '../../components/RelatedTools.astro';";
		if (!src.includes(anchor)) {
			console.log(`WARN ${file}: no RelatedTools import`);
			continue;
		}
		src = src.replace(
			anchor,
			`${anchor}\nimport ${component} from '../../components/${component}.astro';`,
		);
		const target = '\t<RelatedTools';
		if (!src.includes(target)) {
			console.log(`WARN ${file}: no RelatedTools usage`);
			continue;
		}
		src = src.replace(target, `\t<${component} />\n\n${target}`);
		await writeFile(file, src, 'utf8');
		console.log(`updated ${file}`);
	}
}
