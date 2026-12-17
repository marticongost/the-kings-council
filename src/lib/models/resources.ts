import { locales, type Locale } from '#lib/i18n/locales';
import { translate, type LocalizedText } from '#lib/i18n/localized';

export const resourceTypes = [
	'prestige',
	'power',
	'intrigue',
	'strength',
	'gold',
	'faith',
	'any',
	'favour',
	'infamy'
] as const;

export type ResourceType = (typeof resourceTypes)[number];

export function isResourceType(value: string): value is ResourceType {
	return resourceTypes.includes(value as ResourceType);
}

export class Resource {
	readonly type: ResourceType;
	readonly title: string;

	constructor(type: ResourceType, title: string) {
		this.type = type;
		this.title = title;
	}
}

export const resourceTitles: Record<ResourceType, LocalizedText> = {
	prestige: { ca: 'Prestigi', en: 'Prestige' },
	power: { ca: 'Poder', en: 'Power' },
	intrigue: { ca: 'Intriga', en: 'Intrigue' },
	strength: { ca: 'Força', en: 'Strength' },
	gold: { ca: 'Diners', en: 'Gold' },
	faith: { ca: 'Fè', en: 'Faith' },
	any: { ca: 'Qualsevol', en: 'Any' },
	favour: { ca: 'Favor', en: 'Favour' },
	infamy: { ca: 'Infàmia', en: 'Infamy' }
};

const resourcesByLocale = Object.fromEntries(
	locales.map((locale) => [
		locale,
		Object.fromEntries(
			resourceTypes.map((type) => [
				type,
				new Resource(type, translate(resourceTitles[type], locale))
			])
		)
	])
) as Record<Locale, Record<ResourceType, Resource>>;

export function getResource(type: ResourceType, locale: Locale): Resource {
	return resourcesByLocale[locale][type];
}
