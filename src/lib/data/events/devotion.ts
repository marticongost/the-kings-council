import type { EventData } from '#lib/models/cards';

export default {
	title: { ca: 'Devoció', en: 'Devotion' },
	capabilities: [
		{
			type: 'reaction',
			trigger: 'whenRevealed',
			effects: {
				ca: '{duel} {faith} entre tots els {kingdom-members}. Els vencedors guanyen {prestige 1}.',
				en: '{duel} {faith} among all {kingdom-members}. The winners gain {prestige 1}.'
			}
		}
	]
} satisfies EventData;
