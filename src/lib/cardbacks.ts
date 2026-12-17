import { getCardSheetLayout, type CardSheetLayout } from '#lib/cardsheets';
import type { Locale } from '#lib/i18n/locales';
import { translate, type LocalizedText } from '#lib/i18n/localized';
import { miniPortrait, tall, tarot, type CardSize } from '#lib/styles/cards';

/**
 * The names of the card back artwork in `static/svg/card-back-backgrounds`, one per card
 * type and sub-type. Visible and hidden assets share the `asset` back. Keep this list in
 * sync with the files in that directory.
 */
export const cardBackTypes = [
	'asset',
	'collective-goal',
	'common-actions',
	'common-indications',
	'fate',
	'house',
	'law',
	'office',
	'personal-goal',
	'plot',
	'tactic'
] as const;

export type CardBackType = (typeof cardBackTypes)[number];

/** Human-readable title of every card back type, for menus and headings. */
export const cardBackTypeTitles: Record<CardBackType, LocalizedText> = {
	asset: { ca: 'Actiu', en: 'Asset' },
	'collective-goal': { ca: 'Objectiu col·lectiu', en: 'Collective goal' },
	'common-actions': { ca: 'Accions comunes', en: 'Common actions' },
	'common-indications': { ca: 'Indicacions', en: 'Indications' },
	fate: { ca: 'Destí', en: 'Fate' },
	house: { ca: 'Casa', en: 'House' },
	law: { ca: 'Llei', en: 'Law' },
	office: { ca: 'Càrrec', en: 'Office' },
	'personal-goal': { ca: 'Objectiu personal', en: 'Personal goal' },
	plot: { ca: 'Complot', en: 'Plot' },
	tactic: { ca: 'Tàctica', en: 'Tactic' }
};

export function getCardBackTitle(type: CardBackType, locale: Locale): string {
	return translate(cardBackTypeTitles[type], locale);
}

const cardBackTypeSet: ReadonlySet<string> = new Set(cardBackTypes);

export function isCardBackType(value: string): value is CardBackType {
	return cardBackTypeSet.has(value);
}

/** Fate cards are tarot-sized, plot cards are portrait minis, and every other card is standard. */
export function getCardBackSize(type: CardBackType): CardSize {
	if (type === 'fate') {
		return tarot;
	}
	if (type === 'plot') {
		return miniPortrait;
	}
	return tall;
}

/** The way the backs of a card type are laid out on a single A4 sheet. */
export function getCardBackSheet(type: CardBackType): CardSheetLayout {
	return getCardSheetLayout(getCardBackSize(type));
}
