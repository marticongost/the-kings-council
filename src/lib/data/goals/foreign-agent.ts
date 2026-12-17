import type { GoalData } from '#lib/models/cards';

export default {
	title: { ca: 'Agent estranger', en: 'Foreign agent' },
	goalType: 'collective',
	capabilities: [
		{
			type: 'reaction',
			trigger: 'whenRevealed',
			effects: {
				ca: 'Si només hi ha un sol regne en joc, descarta aquesta carta i roba un altre objectiu col·lectiu.',
				en: 'If there is only one kingdom in play, discard this card and draw another collective goal.'
			}
		},
		{
			type: 'reaction',
			trigger: 'gameStart',
			effects: {
				ca: 'Escull un {perm-input kingdom} que no sigui el teu.',
				en: 'Choose a {perm-input kingdom} that is not yours.'
			}
		},
		{
			type: 'reaction',
			trigger: 'gameEnd',
			effects: {
				ca: 'Guanya {prestige 1} per cada {kingdom-stat} del {kingdom} escollit per sobre els de la resta de {kingdoms}. Guanya {prestige 2} extra si és el millor en tots els indicadors.',
				en: 'Gain {prestige 1} for each {kingdom-stat} of the chosen {kingdom} above those of the other {kingdoms}. Gain {prestige 2} extra if it is the best in all kingdom stats.'
			}
		}
	]
} satisfies GoalData;
