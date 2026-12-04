// @ts-check
import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';
import { readFile, writeFile, rm } from 'node:fs/promises';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	site: 'https://trueonlinecompass.com',
	i18n: {
		defaultLocale: 'en',
		locales: ['en', 'es', 'ja', 'fr', 'de', 'pt', 'ko', 'it', 'id', 'bn', 'tr', 'ur', 'ar'],
		routing: {
			prefixDefaultLocale: false,
		},
	},
	redirects: {
		'/compass': '/',
		'/ar/compass': '/ar/',
		'/bn/compass': '/bn/',
		'/de/compass': '/de/',
		'/es/compass': '/es/',
		'/fr/compass': '/fr/',
		'/id/compass': '/id/',
		'/it/compass': '/it/',
		'/ja/compass': '/ja/',
		'/ko/compass': '/ko/',
		'/pt/compass': '/pt/',
		'/tr/compass': '/tr/',
		'/ur/compass': '/ur/',
	},
	integrations: [
		sitemap({
			filter: (page) => {
				const pathname = new URL(page).pathname;
				if (/\/(?:privacy|terms|404|500)\/$/.test(pathname)) return false;
				return true;
			},
		}),
		{
			name: 'single-sitemap',
			hooks: {
				'astro:build:done': async ({ dir }) => {
					const base = fileURLToPath(dir);
					const chunk = `${base}sitemap-0.xml`;
					const target = `${base}sitemap.xml`;
					try {
						await writeFile(target, await readFile(chunk));
						await rm(`${base}sitemap-0.xml`);
						await rm(`${base}sitemap-index.xml`);
					} catch {}
				},
			},
		},
	],
	vite: {
		plugins: [tailwindcss()],
	},
});
