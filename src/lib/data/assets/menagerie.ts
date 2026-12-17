import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Col·lecció de feres', en: 'Menagerie' },
	properties: ['land', 'luxury'],
	capabilities: [
		{
			type: 'reaction',
			trigger: 'gameEnd',
			effects: { ca: 'Guanyar {prestige 1}.', en: 'Gain {prestige 1}.' }
		}
	]
} satisfies AssetData;
