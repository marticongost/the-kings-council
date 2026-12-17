import type { EventData } from '#lib/models/cards';

export default {
	title: { ca: 'Cacera', en: 'Hunt' },
	capabilities: [
		{
			type: 'reaction',
			trigger: 'whenRevealed',
			effects: {
				ca: '{duel} {power} entre tots els {kingdom-members}. Els vencedors guanyen {prestige 1}.',
				en: '{duel} {power} among all {kingdom-members}. The winners gain {prestige 1}.'
			}
		}
	]
} satisfies EventData;
