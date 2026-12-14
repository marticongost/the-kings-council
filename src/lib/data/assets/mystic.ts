import type { AssetData } from '#lib/models/cards';

export default {
	title: 'Místic',
	properties: ['retinue', 'knowledge', 'holy'],
	capabilities: [
		{
			title: 'Influència',
			type: 'action',
			cost: { faith: 1 },
			effects: 'Guanyar {power 2}.'
		},
		{
			title: 'Ensenyament',
			type: 'action',
			cost: { gold: '2 + {kingdom-stat-friction}' },
			effects: 'El teu regne guanya {grace 1}.'
		}
	]
} satisfies AssetData;
