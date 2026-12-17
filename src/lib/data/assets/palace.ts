import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Palau', en: 'Palace' },
	properties: ['land', 'luxury'],
	capabilities: [
		{
			type: 'reaction',
			trigger: 'turnStart',
			effects: { ca: 'Guanyar {power 1}.', en: 'Gain {power 1}.' }
		},
		{
			title: { ca: 'Banquet', en: 'Banquet' },
			type: 'action',
			cost: { gold: '3 + {kingdom-stat-friction}' },
			effects: {
				ca: 'El teu regne guanya {stability 1}.',
				en: 'Your kingdom gains {stability 1}.'
			}
		}
	]
} satisfies AssetData;
