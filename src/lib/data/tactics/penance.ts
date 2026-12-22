import { type TacticData } from '#lib/models/cards';

export default {
	title: { ca: 'Penitència', en: 'Penance' },
	copies: 2,
	properties: ['boost'],
	discardBonus: { faith: 1 },
	capabilities: [
		{
			type: 'action',
			cost: { faith: '2 + {kingdom-stat-friction}' },
			effects: { ca: 'El teu regne guanya {grace 1}.', en: 'Your kingdom gains {grace 1}.' }
		}
	]
} satisfies TacticData;
