import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Taller', en: 'Workshop' },
	properties: ['land'],
	capabilities: [
		{
			type: 'reaction',
			trigger: 'turnStart',
			effects: { ca: 'Guanyar {gold 1}.', en: 'Gain {gold 1}.' }
		},
		{
			title: { ca: 'Producció', en: 'Production' },
			type: 'action',
			cost: { gold: '3 + {kingdom-stat-friction}' },
			effects: { ca: 'El teu regne guanya {wealth 1}.', en: 'Your kingdom gains {wealth 1}.' }
		}
	]
} satisfies AssetData;
