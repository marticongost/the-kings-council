import { fallbackLocale, isLocale, type Locale } from './locales';

/** Storage key holding the user's last selected or visited locale. */
export const localeStorageKey = 'the-kings-council:locale';

export type AcceptedLanguages = string | ReadonlyArray<string> | null | undefined;

interface LanguagePreference {
	tag: string;
	quality: number;
	index: number;
}

/** Parses an `Accept-Language` header into tags ordered by the user's preference. */
export function parseAcceptLanguage(header: string): Array<string> {
	const preferences: Array<LanguagePreference> = [];

	for (const [index, part] of header.split(',').entries()) {
		const pieces = part.trim().split(';');
		const tag = pieces[0]?.trim().toLowerCase();
		if (!tag) continue;

		let quality = 1;
		for (const parameter of pieces.slice(1)) {
			const [name, rawValue] = parameter.trim().split('=');
			if (name?.toLowerCase() === 'q') {
				const parsed = Number(rawValue);
				quality = Number.isFinite(parsed) ? Math.min(Math.max(parsed, 0), 1) : 0;
			}
		}

		preferences.push({ tag, quality, index });
	}

	return preferences
		.filter((preference) => preference.quality > 0)
		.sort((a, b) => b.quality - a.quality || a.index - b.index)
		.map((preference) => preference.tag);
}

function localeFromTag(tag: string): Locale | undefined {
	const normalized = tag.trim().toLowerCase();
	if (!normalized || normalized === '*') return undefined;
	if (isLocale(normalized)) return normalized;
	const base = normalized.split('-')[0];
	return isLocale(base) ? base : undefined;
}

function acceptedLanguageTags(accepted: AcceptedLanguages): Array<string> {
	if (!accepted) return [];
	if (typeof accepted === 'string') return parseAcceptLanguage(accepted);
	return [...accepted];
}

/**
 * Picks the preferred locale using the stored selection first, then the user's accepted
 * languages in their stated order, and finally English.
 */
export function detectPreferredLocale({
	storedLocale,
	acceptedLanguages
}: {
	storedLocale?: string | null;
	acceptedLanguages?: AcceptedLanguages;
}): Locale {
	if (storedLocale && isLocale(storedLocale)) return storedLocale;

	for (const tag of acceptedLanguageTags(acceptedLanguages)) {
		const locale = localeFromTag(tag);
		if (locale) return locale;
	}

	return fallbackLocale;
}

/** Reads the last locale selected by the user, if available and valid. */
export function readStoredLocale(): Locale | undefined {
	if (typeof window === 'undefined') return undefined;
	try {
		const stored = window.localStorage.getItem(localeStorageKey);
		return stored && isLocale(stored) ? stored : undefined;
	} catch {
		return undefined;
	}
}

/** Persists the user's preferred locale for future unprefixed redirects. */
export function storeLocale(locale: Locale): void {
	if (typeof window === 'undefined') return;
	try {
		window.localStorage.setItem(localeStorageKey, locale);
	} catch {
		// Storage can be unavailable (private mode, quota); preference simply is not persisted.
	}
}

/** Reads the browser's language preferences as an ordered list of tags. */
export function browserLanguages(): Array<string> {
	if (typeof navigator === 'undefined') return [];
	if (navigator.languages?.length) return [...navigator.languages];
	return navigator.language ? [navigator.language] : [];
}
