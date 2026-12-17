import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Místic', en: 'Mystic' },
	properties: ['retinue', 'knowledge', 'holy'],
	capabilities: [
		{
			title: { ca: 'Influència', en: 'Influence' },
			type: 'action',
			cost: { faith: 1 },
			effects: { ca: 'Guanyar {power 2}.', en: 'Gain {power 2}.' }
		},
		{
			title: { ca: 'Ensenyament', en: 'Teaching' },
			type: 'action',
			cost: { gold: '3 + {kingdom-stat-friction}' },
			effects: {
				ca: 'El teu regne guanya {grace 1}.',
				en: 'Your kingdom gains {grace 1}.'
			}
		}
	]
} satisfies AssetData;
