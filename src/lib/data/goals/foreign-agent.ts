import type { GoalData } from '#lib/models/cards';

export default {
	title: 'Agent estranger',
	goalType: 'collective',
	capabilities: [
		{
			type: 'reaction',
			trigger: 'whenRevealed',
			effects:
				'Si només hi ha un sol regne en joc, descarta aquesta carta i roba un altre objectiu col·lectiu.'
		},
		{
			type: 'reaction',
			trigger: 'gameStart',
			effects: 'Escull un {perm-input kingdom} que no sigui el teu.'
		},
		{
			type: 'reaction',
			trigger: 'gameEnd',
			effects:
				'Guanya {prestige 1} per cada {kingdom-stat} del {kingdom} escollit per sobre els de la resta de {kingdoms}. Guanya {prestige 2} extra si és el millor en tots els indicadors.'
		}
	]
} satisfies GoalData;
