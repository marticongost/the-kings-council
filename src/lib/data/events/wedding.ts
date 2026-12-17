import type { EventData } from '#lib/models/cards';

export default {
	title: { ca: 'Casament', en: 'Wedding' },
	capabilities: [
		{
			type: 'reaction',
			trigger: 'whenRevealed',
			effects: {
				ca: '{duel} {gold} entre tots els {kingdom-members}. Els vencedors guanyen {prestige 1}.',
				en: '{duel} {gold} among all {kingdom-members}. The winners gain {prestige 1}.'
			}
		}
	]
} satisfies EventData;
