import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Col·lecció de llibres', en: 'Book collection' },
	properties: ['object', 'luxury', 'knowledge'],
	capabilities: [
		{
			type: 'action',
			title: { ca: 'Lliçons dels mestres clàssics', en: 'Lessons from the classical masters' },
			cost: { power: 1 },
			effects: {
				ca: 'Robar 3 {tactics}; a continuació, descartar 2 {tactics} (poden ser tant cartes que ja tinguessis com les que acabes de robar).',
				en: 'Draw 3 {tactics}; then discard 2 {tactics} (they can be either cards you already had or cards you just drew).'
			}
		}
	]
} satisfies AssetData;
