import { type TacticData } from '#lib/models/cards';

export default {
	title: 'Confessió',
	copies: 2,
	discardBonus: { faith: 1 },
	capabilities: [
		{
			type: 'action',
			title: 'Expiar els pecats',
			cost: { faith: 3 },
			effects: 'Elimina {infamy 1}.'
		}
	]
} satisfies TacticData;
