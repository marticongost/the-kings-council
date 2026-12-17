import { type TacticData } from '#lib/models/cards';

export default {
	title: { ca: 'Festival', en: 'Festival' },
	copies: 2,
	properties: ['boost'],
	discardBonus: { gold: 1 },
	capabilities: [
		{
			type: 'action',
			cost: { gold: '2 + {kingdom-stat-friction}' },
			effects: { ca: 'El teu regne guanya {stability 1}.', en: 'Your kingdom gains {stability 1}.' }
		}
	]
} satisfies TacticData;
