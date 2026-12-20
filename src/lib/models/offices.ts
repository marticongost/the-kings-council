import type { Locale } from '#lib/i18n/locales';
import { translate, type LocalizedText } from '#lib/i18n/localized';
import type { ResourceType } from './resources';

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

/** Office responsible for distributing each resource. */
export const resourceResponsibleOffice: Partial<Record<ResourceType, OfficeType>> = {
	gold: 'treasurer',
	power: 'chancellor',
	strength: 'marshal',
	faith: 'bishop',
	intrigue: 'spy'
};

export function getResponsibleOffice(resource: ResourceType): OfficeType {
	const office = resourceResponsibleOffice[resource];
	if (!office) throw new Error(`No responsible office for resource: ${resource}`);
	return office;
}
