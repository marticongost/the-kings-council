import { fallbackLocale, sourceLocale, type Locale } from './locales';

/** A value available in every supported locale. */
export type Localized<T = string> = Record<Locale, T>;

/** A piece of text available in every supported locale. */
export type LocalizedText = Localized<string>;

/** Resolves localized text, falling back to English and then the source language when empty. */
export function translate(value: LocalizedText, locale: Locale): string {
	return value[locale] || value[fallbackLocale] || value[sourceLocale] || '';
}

/** Joins localized parts into a single localized text for each locale. */
export function joinLocalized(
	parts: ReadonlyArray<LocalizedText | string>,
	separator = ' '
): LocalizedText {
	const join = (locale: Locale) =>
		parts
			.map((part) => (typeof part === 'string' ? part : part[locale]))
			.filter((part) => part.length > 0)
			.join(separator);
	return { ca: join('ca'), en: join('en') };
}
