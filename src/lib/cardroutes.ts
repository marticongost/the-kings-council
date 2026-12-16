import { cardsCatalog } from './data/catalog';
import { isFateCard, type Card } from './models/cards';

/** A card listing page and the cards it contains. */
export type CardSection = 'cards' | 'fate-cards';

export function isCardInSection(card: Card, section: CardSection): boolean {
	return section === 'fate-cards' ? isFateCard(card) : !isFateCard(card);
}

export function sectionCards(section: CardSection): Array<Card> {
	return cardsCatalog.all().filter((card) => isCardInSection(card, section));
}

export function sectionCard(section: CardSection, id: string): Card | undefined {
	const card = cardsCatalog.byId(id);
	return card && isCardInSection(card, section) ? card : undefined;
}

export function sectionOf(card: Card): CardSection {
	return isFateCard(card) ? 'fate-cards' : 'cards';
}

export function sectionHref(section: CardSection): string {
	return `/${section}`;
}

export function cardHref(card: Card): string {
	return `/${sectionOf(card)}/${card.id}`;
}
