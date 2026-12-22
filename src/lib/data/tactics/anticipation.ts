import { type TacticData } from '#lib/models/cards';

export default {
	title: { ca: 'Anticipació', en: 'Anticipation' },
	copies: 2,
	discardBonus: { faith: 1 },
	properties: [],
	capabilities: [
		{
			type: 'reaction',
			trigger: 'actionActivated',
			cost: { power: 1 },
			effects: {
				ca: "Cancel·lar l'acció i tots els seus efectes.",
				en: 'Cancel the action and all its effects.'
			}
		}
	]
} satisfies TacticData;
