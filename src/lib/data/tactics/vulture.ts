import { type TacticData } from '#lib/models/cards';

export default {
	title: { ca: 'Voltor', en: 'Vulture' },
	copies: 2,
	discardBonus: { intrigue: 1 },
	properties: ['selfishness'],
	capabilities: [
		{
			type: 'action',
			cost: { intrigue: 1 },
			effects: {
				ca: 'Per cada {kingdom-stat} amb valor 1 guanyes {gold 1} i {power 1}.',
				en: 'For each {kingdom-stat} with a value of 1, you gain {gold 1} and {power 1}.'
			}
		}
	]
} satisfies TacticData;
