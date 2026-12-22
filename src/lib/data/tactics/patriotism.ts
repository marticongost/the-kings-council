import { type TacticData } from '#lib/models/cards';

export default {
	title: { ca: 'Patriotisme', en: 'Patriotism' },
	copies: 2,
	properties: ['boost'],
	discardBonus: { power: 1 },
	capabilities: [
		{
			type: 'action',
			cost: { power: '2 + {kingdom-stat-friction}' },
			effects: { ca: 'El teu regne guanya {stability 1}.', en: 'Your kingdom gains {stability 1}.' }
		}
	]
} satisfies TacticData;
