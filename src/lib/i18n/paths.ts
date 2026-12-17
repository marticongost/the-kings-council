import { isLocale, type Locale } from './locales';

/** Prefixes an unprefixed path with the given locale. */
export function localizedPath(locale: Locale, path: string): string {
	const suffix = path === '' || path === '/' ? '' : path.startsWith('/') ? path : `/${path}`;
	return `/${locale}${suffix}`;
}

/** Returns the locale prefix of a pathname, if it has one. */
export function localeFromPathname(pathname: string): Locale | undefined {
	const segment = pathname.split('/')[1] ?? '';
	return isLocale(segment) ? segment : undefined;
}

/** Splits a pathname into its locale prefix, if any, and the remaining path. */
export function stripLocaleFromPathname(pathname: string): {
	locale: Locale | undefined;
	path: string;
} {
	const segments = pathname.split('/');
	if (segments.length > 1 && isLocale(segments[1])) {
		const locale = segments[1];
		const rest = segments.slice(2).join('/');
		return { locale, path: rest ? `/${rest}` : '/' };
	}
	return { locale: undefined, path: pathname || '/' };
}

/** Returns the equivalent pathname in another locale. */
export function switchLocalePath(pathname: string, locale: Locale): string {
	const { path } = stripLocaleFromPathname(pathname);
	return localizedPath(locale, path);
}
