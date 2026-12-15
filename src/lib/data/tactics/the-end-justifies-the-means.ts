import { type TacticData } from '#lib/models/cards';

export default {
	title: 'El fi justifica els mitjans',
	copies: 2,
	discardBonus: { power: 1 },
	capabilities: [
		{
			type: 'action',
			effects: 'Guanya {any 2} i {infamy 1}.'
		}
	]
} satisfies TacticData;
