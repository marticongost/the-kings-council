import { type TacticData } from '#lib/models/cards';

export default {
	title: { ca: 'El fi justifica els mitjans', en: 'The end justifies the means' },
	copies: 2,
	discardBonus: { power: 1 },
	capabilities: [
		{
			type: 'action',
			effects: { ca: 'Guanya {any 2} i {infamy 1}.', en: 'Gain {any 2} and {infamy 1}.' }
		}
	]
} satisfies TacticData;
