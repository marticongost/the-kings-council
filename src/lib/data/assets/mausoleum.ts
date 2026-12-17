import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Mausoleu', en: 'Mausoleum' },
	properties: ['land', 'holy'],
	capabilities: [
		{
			type: 'reaction',
			trigger: 'kingdomMemberExecuted',
			restrictions: { ca: 'Màxim un cop per torn.', en: 'Maximum once per turn.' },
			effects: { ca: 'Guanyar {prestige 1}.', en: 'Gain {prestige 1}.' }
		}
	]
} satisfies AssetData;
