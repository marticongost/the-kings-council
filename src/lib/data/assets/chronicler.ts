import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Cronista', en: 'Chronicler' },
	properties: ['retinue', 'knowledge'],
	capabilities: [
		{
			type: 'reaction',
			trigger: 'afterWinningDuel',
			restrictions: { ca: 'Màxim un cop per torn.', en: 'Maximum once per turn.' },
			effects: { ca: 'Guanyar {prestige 1}.', en: 'Gain {prestige 1}.' }
		}
	]
} satisfies AssetData;
