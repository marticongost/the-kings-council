import { locales, type Locale } from '#lib/i18n/locales';
import { translate, type LocalizedText } from '#lib/i18n/localized';

export const propertyData = {
	// Card types (implicit properties)
	common: { ca: 'Accions comunes', en: 'Common actions' },
	event: { ca: 'Esdeveniment', en: 'Event' },
	crisis: { ca: 'Crisis', en: 'Crisis' },
	office: { ca: 'Càrrec', en: 'Office' },
	goal: { ca: 'Objectiu', en: 'Goal' },
	tactic: { ca: 'Tàctica', en: 'Tactic' },
	asset: { ca: 'Actiu', en: 'Asset' },
	law: { ca: 'Llei', en: 'Law' },
	house: { ca: 'Casa', en: 'House' },

	// Card sub-types (explicit properties)
	machination: { ca: 'Maquinació', en: 'Machination' },
	agression: { ca: 'Agressió', en: 'Aggression' },
	object: { ca: 'Objecte', en: 'Object' },
	magic: { ca: 'Màgia', en: 'Magic' },
	land: { ca: 'Terres', en: 'Land' },
	retinue: { ca: 'Sèquit', en: 'Retinue' },
	illicit: { ca: 'Il·lícit', en: 'Illicit' },
	luxury: { ca: 'Luxe', en: 'Luxury' },
	military: { ca: 'Militar', en: 'Military' },
	knowledge: { ca: 'Coneixement', en: 'Knowledge' },
	maritime: { ca: 'Marítim', en: 'Maritime' },
	selfishness: { ca: 'Egoïsme', en: 'Selfishness' },
	boost: { ca: 'Millora', en: 'Boost' },
	food: { ca: 'Menjar', en: 'Food' },
	holy: { ca: 'Sagrat', en: 'Holy' },
	privilege: { ca: 'Privilegi', en: 'Privilege' }
} as const satisfies Record<string, LocalizedText>;

export type PropertyId = keyof typeof propertyData;

export class Property {
	readonly id: PropertyId;
	readonly title: string;

	constructor(id: PropertyId, title: string) {
		this.id = id;
		this.title = title;
	}
}

const propertiesByLocale = Object.fromEntries(
	locales.map((locale) => [
		locale,
		Object.fromEntries(
			Object.entries(propertyData).map(([id, title]) => [
				id,
				new Property(id as PropertyId, translate(title, locale))
			])
		)
	])
) as Record<Locale, Record<PropertyId, Property>>;

export function getProperty(id: PropertyId, locale: Locale): Property {
	return propertiesByLocale[locale][id];
}

export function getProperties(locale: Locale): ReadonlyArray<Property> {
	return Object.values(propertiesByLocale[locale]);
}
