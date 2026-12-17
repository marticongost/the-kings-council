import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Joies', en: 'Jewels' },
	properties: ['object', 'luxury'],
	hidden: false,
	capabilities: [
		{
			type: 'reaction',
			trigger: 'gameEnd',
			effects: { ca: 'Guanyar {prestige 1}.', en: 'Gain {prestige 1}.' }
		},
		{
			title: { ca: 'Empenyorar', en: 'Pawn' },
			type: 'action',
			effects: {
				ca: 'Guanyar {gold 3}. {discard} aquest actiu.',
				en: 'Gain {gold 3}. {discard} this asset.'
			}
		}
	]
} satisfies AssetData;
