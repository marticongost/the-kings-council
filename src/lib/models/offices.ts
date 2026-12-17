import type { Locale } from '#lib/i18n/locales';
import { translate, type LocalizedText } from '#lib/i18n/localized';

export const officeTypes = [
	'king',
	'chancellor',
	'marshal',
	'treasurer',
	'bishop',
	'spy',
	'jester'
] as const;

export type OfficeType = (typeof officeTypes)[number];

export const officeTitleData: Record<OfficeType, LocalizedText> = {
	king: { ca: 'Rei', en: 'King' },
	chancellor: { ca: 'Canceller', en: 'Chancellor' },
	marshal: { ca: 'Comandant', en: 'Marshal' },
	treasurer: { ca: 'Tresorer', en: 'Treasurer' },
	bishop: { ca: 'Bisbe', en: 'Bishop' },
	spy: { ca: 'Espia', en: 'Spy' },
	jester: { ca: 'Bufó', en: 'Jester' }
};

export function getOfficeName(type: OfficeType, locale: Locale): string {
	return translate(officeTitleData[type], locale);
}
