import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Monestir', en: 'Monastery' },
	properties: ['land', 'holy', 'knowledge'],
	capabilities: [
		{
			type: 'action',
			title: { ca: 'Contemplació', en: 'Contemplation' },
			cost: { power: 1 },
			effects: { ca: 'Guanyar {faith 2}.', en: 'Gain {faith 2}.' }
		}
	]
} satisfies AssetData;
