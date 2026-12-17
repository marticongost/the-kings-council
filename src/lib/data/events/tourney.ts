import type { EventData } from '#lib/models/cards';

export default {
	title: { ca: 'Torneig', en: 'Tourney' },
	capabilities: [
		{
			type: 'reaction',
			trigger: 'whenRevealed',
			effects: {
				ca: '{duel} {strength} entre tots els {players} del regne. Els vencedors guanyen {prestige 1}.',
				en: '{duel} {strength} among all the {players} of the kingdom. The winners gain {prestige 1}.'
			}
		}
	]
} satisfies EventData;
