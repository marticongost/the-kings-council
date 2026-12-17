import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Espècies', en: 'Spices' },
	properties: ['object', 'food', 'luxury', 'maritime'],
	hidden: false,
	capabilities: [
		{
			title: { ca: "Valuoses com l'or", en: 'As valuable as gold' },
			type: 'action',
			cost: { power: '3 + {kingdom-stat-friction}' },
			effects: {
				ca: 'El teu regne guanya {wealth 1}. Guanyar {gold 1}.',
				en: 'Your kingdom gains {wealth 1}. Gain {gold 1}.'
			}
		}
	]
} satisfies AssetData;
