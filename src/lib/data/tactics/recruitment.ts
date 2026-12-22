import { type TacticData } from '#lib/models/cards';

export default {
	title: { ca: 'Reclutament', en: 'Recruitment' },
	copies: 2,
	properties: ['boost'],
	discardBonus: { strength: 1 },
	capabilities: [
		{
			type: 'action',
			cost: { strength: '2 + {kingdom-stat-friction}' },
			effects: { ca: 'El teu regne guanya {might 1}.', en: 'Your kingdom gains {might 1}.' }
		}
	]
} satisfies TacticData;
