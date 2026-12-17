import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Poble coster', en: 'Coastal village' },
	properties: ['land', 'maritime', 'food'],
	capabilities: [
		{
			type: 'action',
			title: { ca: 'Pesca', en: 'Fishing' },
			cost: { strength: 1 },
			effects: { ca: 'Guanyar {gold 2}.', en: 'Gain {gold 2}.' }
		}
	]
} satisfies AssetData;
