import { locales, type Locale } from '#lib/i18n/locales';
import { translate, type LocalizedText } from '#lib/i18n/localized';

export const kingdomStatTypes = ['stability', 'wealth', 'might', 'grace'] as const;

/** Friction cost for changing a kingdom stat to the given value. */
export function kingdomStatFriction(value: number): number {
	return Math.abs(value - 3);
}

export type KingdomStatType = (typeof kingdomStatTypes)[number];

export class KingdomStat {
	readonly type: KingdomStatType;
	readonly title: string;

	constructor(type: KingdomStatType, title: string) {
		this.type = type;
		this.title = title;
	}
}

export const kingdomStatTitles: Record<KingdomStatType, LocalizedText> = {
	stability: { ca: 'Estabilitat', en: 'Stability' },
	wealth: { ca: 'Riquesa', en: 'Wealth' },
	might: { ca: 'Exèrcit', en: 'Might' },
	grace: { ca: 'Gràcia', en: 'Grace' }
};

const kingdomStatsByLocale = Object.fromEntries(
	locales.map((locale) => [
		locale,
		Object.fromEntries(
			kingdomStatTypes.map((type) => [
				type,
				new KingdomStat(type, translate(kingdomStatTitles[type], locale))
			])
		)
	])
) as Record<Locale, Record<KingdomStatType, KingdomStat>>;

export function getKingdomStat(type: KingdomStatType, locale: Locale): KingdomStat {
	return kingdomStatsByLocale[locale][type];
}
