import { describe, expect, it } from 'vitest';
import { translate } from '#lib/i18n/localized';
import {
	localizedPath,
	localeFromPathname,
	stripLocaleFromPathname,
	switchLocalePath
} from '#lib/i18n/paths';
import { detectPreferredLocale, parseAcceptLanguage } from '#lib/i18n/preferred-locale';
import { parseTemplate } from '#lib/i18n/template';

describe('locale paths', () => {
	it('prefixes paths with a locale', () => {
		expect(localizedPath('ca', '/rules')).toBe('/ca/rules');
		expect(localizedPath('en', 'cards/chancellor')).toBe('/en/cards/chancellor');
		expect(localizedPath('en', '/')).toBe('/en');
	});

	it('reads and strips locale prefixes', () => {
		expect(localeFromPathname('/ca/cards/king')).toBe('ca');
		expect(localeFromPathname('/en')).toBe('en');
		expect(localeFromPathname('/cards/king')).toBeUndefined();
		expect(stripLocaleFromPathname('/ca/cards/king')).toEqual({
			locale: 'ca',
			path: '/cards/king'
		});
		expect(stripLocaleFromPathname('/en')).toEqual({ locale: 'en', path: '/' });
		expect(stripLocaleFromPathname('/rules')).toEqual({ locale: undefined, path: '/rules' });
	});

	it('switches the locale prefix while keeping the rest of the path', () => {
		expect(switchLocalePath('/ca/cards/king', 'en')).toBe('/en/cards/king');
		expect(switchLocalePath('/en', 'ca')).toBe('/ca');
		expect(switchLocalePath('/ca/simulator', 'ca')).toBe('/ca/simulator');
	});
});

describe('preferred locale detection', () => {
	it('parses Accept-Language with quality ordering', () => {
		expect(parseAcceptLanguage('fr;q=0.5, ca-ES;q=0.9, en;q=0.8')).toEqual(['ca-es', 'en', 'fr']);
		expect(parseAcceptLanguage('ca;q=0, en;q=0.5')).toEqual(['en']);
	});

	it('prefers the stored selection over browser languages', () => {
		expect(
			detectPreferredLocale({
				storedLocale: 'ca',
				acceptedLanguages: ['en-US', 'en']
			})
		).toBe('ca');
	});

	it('honors accepted language order and region tags', () => {
		expect(
			detectPreferredLocale({
				storedLocale: null,
				acceptedLanguages: ['fr-FR', 'ca-ES', 'en-US']
			})
		).toBe('ca');
		expect(
			detectPreferredLocale({
				storedLocale: undefined,
				acceptedLanguages: 'fr;q=1, en-GB;q=0.7, ca;q=0.5'
			})
		).toBe('en');
	});

	it('ignores unsupported and invalid stored values and falls back to English', () => {
		expect(
			detectPreferredLocale({
				storedLocale: 'fr',
				acceptedLanguages: ['de-DE', 'fr-FR']
			})
		).toBe('en');
		expect(detectPreferredLocale({ acceptedLanguages: '*' })).toBe('en');
		expect(detectPreferredLocale({})).toBe('en');
	});
});

describe('text templates', () => {
	it('splits text and named placeholders', () => {
		expect(parseTemplate('Hello %(name), you have %(count) cards')).toEqual([
			{ type: 'text', value: 'Hello ' },
			{ type: 'placeholder', name: 'name' },
			{ type: 'text', value: ', you have ' },
			{ type: 'placeholder', name: 'count' },
			{ type: 'text', value: ' cards' }
		]);
		expect(parseTemplate('%(value)')).toEqual([{ type: 'placeholder', name: 'value' }]);
		expect(parseTemplate('plain')).toEqual([{ type: 'text', value: 'plain' }]);
	});
});

describe('localized text', () => {
	it('translates to the active locale and falls back to English when empty', () => {
		expect(translate({ ca: 'Hola', en: 'Hello' }, 'ca')).toBe('Hola');
		expect(translate({ ca: 'Hola', en: 'Hello' }, 'en')).toBe('Hello');
		expect(translate({ ca: 'Hola', en: '' }, 'en')).toBe('Hola');
	});
});
