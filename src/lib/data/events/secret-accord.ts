import type { EventData } from '#lib/models/cards';

export default {
	title: { ca: 'Acord secret', en: 'Secret Accord' },
	capabilities: [
		{
			type: 'reaction',
			trigger: 'whenRevealed',
			effects: {
				ca: '{duel} {intrigue} entre tots els {kingdom-members}. Els vencedors guanyen {prestige 1}.',
				en: '{duel} {intrigue} among all {kingdom-members}. The winners gain {prestige 1}.'
			}
		}
	]
} satisfies EventData;
