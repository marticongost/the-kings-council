import { type TacticData } from '#lib/models/cards';

export default {
	title: { ca: 'Inversió', en: 'Investment' },
	copies: 2,
	properties: ['boost'],
	discardBonus: { gold: 1 },
	capabilities: [
		{
			type: 'action',
			cost: { gold: '2 + {kingdom-stat-friction}' },
			effects: { ca: 'El teu regne guanya {wealth 1}.', en: 'Your kingdom gains {wealth 1}.' }
		}
	]
} satisfies TacticData;
