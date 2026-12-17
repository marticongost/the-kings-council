import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Castell', en: 'Castle' },
	properties: ['land', 'military'],
	capabilities: [
		{
			type: 'reaction',
			trigger: 'turnStart',
			effects: { ca: 'Guanyar {strength 1}.', en: 'Gain {strength 1}.' }
		},
		{
			title: { ca: 'Ampliació', en: 'Expansion' },
			type: 'action',
			cost: { gold: '3 + {kingdom-stat-friction}' },
			effects: { ca: 'El teu regne guanya {might 1}.', en: 'Your kingdom gains {might 1}.' }
		}
	]
} satisfies AssetData;
