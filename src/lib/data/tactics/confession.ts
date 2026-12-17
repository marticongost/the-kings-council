import { type TacticData } from '#lib/models/cards';

export default {
	title: { ca: 'Confessió', en: 'Confession' },
	copies: 2,
	discardBonus: { faith: 1 },
	capabilities: [
		{
			type: 'action',
			title: { ca: 'Expiar els pecats', en: 'Atone for your sins' },
			cost: { faith: 3 },
			effects: { ca: 'Elimina {infamy 1}.', en: 'Remove {infamy 1}.' }
		}
	]
} satisfies TacticData;
