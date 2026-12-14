import type { AssetData } from '#lib/models/cards';

export default {
	title: 'Atles marítim',
	properties: ['object', 'knowledge', 'maritime'],
	capabilities: [
		{
			title: 'Expedició cartogràfica',
			type: 'action',
			cost: { gold: 2, strength: 2 },
			effects: 'Guanyar {prestige 1}.'
		}
	]
} satisfies AssetData;
