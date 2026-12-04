import { readFile, writeFile } from 'node:fs/promises';

const langs = ['es', 'ja', 'fr', 'de', 'pt', 'ko', 'it', 'id', 'bn', 'tr', 'ur', 'ar'];

for (const lang of langs) {
	const file = `src/pages/${lang}/index.astro`;
	let src = await readFile(file, 'utf8');
	if (src.includes('WhyChooseCompass')) {
		console.log(`skip ${file} (already present)`);
		continue;
	}
	const importAnchor = "import Compass from '../../components/Compass.astro';";
	if (!src.includes(importAnchor)) {
		console.log(`WARN ${file}: no Compass import`);
		continue;
	}
	src = src.replace(
		importAnchor,
		`${importAnchor}\nimport WhyChooseCompass from '../../components/WhyChooseCompass.astro';`,
	);

	const marker =
		/(\r?\n)(\t\t\t<\/div>\r?\n\t\t<\/div>\r?\n\t<\/section>\r?\n\r?\n\t<!-- ─── Calibration)/;
	if (!marker.test(src)) {
		console.log(`WARN ${file}: no about/calibration boundary`);
		continue;
	}
	src = src.replace(marker, '$1\t\t\t\t<WhyChooseCompass />$1$2');
	await writeFile(file, src, 'utf8');
	console.log(`updated ${file}`);
}
