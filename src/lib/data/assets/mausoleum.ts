import type { AssetData } from '#lib/models/cards';

export default {
	title: 'Mausoleu',
	properties: ['land', 'holy'],
	capabilities: [
		{
			type: 'reaction',
			trigger: 'kingdomMemberExecuted',
			restrictions: 'Màxim un cop per torn.',
			effects: 'Guanyar {prestige 1}.'
		}
	]
} satisfies AssetData;
