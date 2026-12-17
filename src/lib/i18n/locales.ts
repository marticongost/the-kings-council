export const locales = ['ca', 'en'] as const;

export type Locale = (typeof locales)[number];

/** The language the source content is written in. */
export const sourceLocale: Locale = 'ca';

/** The language used when no preference matches. */
export const fallbackLocale: Locale = 'en';

export function isLocale(value: string): value is Locale {
	return (locales as ReadonlyArray<string>).includes(value);
}

/** A locale's name in its own language, for the language switcher. */
export const localeNames: Record<Locale, string> = {
	ca: 'Català',
	en: 'English'
};
