import type { AssetData } from '#lib/models/cards';

export default {
	title: 'Terrenys de cultiu',
	properties: ['land', 'food'],
	capabilities: [
		{
			type: 'reaction',
			trigger: 'turnStart',
			effects: 'Guanyar {gold 1}.'
		},
		{
			title: 'Collita',
			type: 'action',
			cost: { strength: '3 + {kingdom-stat-friction}' },
			effects: 'El teu regne guanya {wealth 1}.'
		}
	]
} satisfies AssetData;
