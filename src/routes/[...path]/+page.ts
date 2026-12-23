import { cardBackTypes } from '#lib/cardbacks';
import { cardsCatalog } from '#lib/data/catalog';
import { isFateCard } from '#lib/models/cards';
import type { EntryGenerator } from './$types';

const staticPaths = [
	'rules',
	'cards',
	'fate-cards',
	'plot-cards',
	'kingdom-sheets',
	'law-row-boards',
	'resources',
	'card-backs',
	'simulator'
];

/** Every unprefixed page path has a redirect page that prepends the preferred locale. */
export const entries: EntryGenerator = () => {
	const cardPaths = cardsCatalog.all('ca').map((card) => ({
		path: `${isFateCard(card) ? 'fate-cards' : 'cards'}/${card.id}`
	}));
	const cardBackPaths = cardBackTypes.map((type) => ({ path: `card-backs/${type}` }));
	return [...staticPaths.map((path) => ({ path })), ...cardPaths, ...cardBackPaths];
};
