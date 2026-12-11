import { getCardSheetLayout, type CardSheetLayout } from '#lib/cardsheets';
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
export const cardBackTypeTitles: Record<CardBackType, string> = {
	asset: 'Actiu',
	'collective-goal': 'Objectiu col·lectiu',
	'common-actions': 'Accions comunes',
	'common-indications': 'Indicacions',
	fate: 'Destí',
	house: 'Casa',
	law: 'Llei',
	office: 'Càrrec',
	'personal-goal': 'Objectiu personal',
	plot: 'Complot',
	tactic: 'Tàctica'
};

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
