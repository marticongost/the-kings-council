import { cardsCatalog } from './data/catalog';
import type { Locale } from './i18n/locales';
import { localizedPath } from './i18n/paths';
import { isFateCard, type Card } from './models/cards';

/** A card listing page and the cards it contains. */
export type CardSection = 'cards' | 'fate-cards';

export function isCardInSection(card: Card, section: CardSection): boolean {
	return section === 'fate-cards' ? isFateCard(card) : !isFateCard(card);
}

export function sectionCards(section: CardSection, locale: Locale): Array<Card> {
	return cardsCatalog.all(locale).filter((card) => isCardInSection(card, section));
}

export function sectionCard(section: CardSection, id: string, locale: Locale): Card | undefined {
	const card = cardsCatalog.byId(id, locale);
	return card && isCardInSection(card, section) ? card : undefined;
}

export function sectionOf(card: Card): CardSection {
	return isFateCard(card) ? 'fate-cards' : 'cards';
}

export function sectionHref(section: CardSection, locale: Locale): string {
	return localizedPath(locale, `/${section}`);
}

export function cardHref(card: Card, locale: Locale): string {
	return localizedPath(locale, `/${sectionOf(card)}/${card.id}`);
}
