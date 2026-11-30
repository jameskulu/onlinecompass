import { ui, defaultLang, type Lang } from './ui';

export function getLangFromUrl(url: URL): Lang {
	const [, lang] = url.pathname.split('/');
	if (lang in ui) return lang as Lang;
	return defaultLang;
}

export function useTranslations(lang: Lang) {
	const localizedUI: Record<string, string> = ui[lang];
	return function t(key: keyof (typeof ui)[typeof defaultLang]): string {
		return key in localizedUI ? localizedUI[key] : ui[defaultLang][key];
	};
}

export function localizePath(lang: Lang, path: string): string {
	const clean = path.startsWith('/') ? path : `/${path}`;
	const withSlash = clean.endsWith('/') ? clean : `${clean}/`;
	if (lang === defaultLang) return withSlash;
	return `/${lang}${withSlash === '/' ? '/' : withSlash}`;
}
