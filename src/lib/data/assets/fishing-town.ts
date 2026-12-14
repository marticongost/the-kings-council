import type { AssetData } from '#lib/models/cards';

export default {
	title: 'Poble coster',
	properties: ['land', 'maritime', 'food'],
	capabilities: [
		{
			type: 'action',
			title: 'Pesca',
			cost: { strength: 1 },
			effects: 'Guanyar {gold 2}.'
		}
	]
} satisfies AssetData;
