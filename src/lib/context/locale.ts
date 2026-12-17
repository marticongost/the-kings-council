import type { Locale } from '#lib/i18n/locales';
import { getContext, setContext } from 'svelte';

const LOCALE_KEY = Symbol('locale');

/** Provides a reactive locale getter to descendant components. */
export function setLocale(getLocale: () => Locale): void {
	setContext(LOCALE_KEY, getLocale);
}

/** Returns the current locale from the nearest locale layout. */
export function getLocale(): Locale {
	return getContext<() => Locale>(LOCALE_KEY)();
}
