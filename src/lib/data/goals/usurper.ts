import type { GoalData } from '#lib/models/cards';

export default {
	title: 'Usurpador',
	goalType: 'personal',
	capabilities: [
		{
			type: 'reaction',
			trigger: 'whenRevealed',
			effects: 'Si ets el {king}, descarta aquesta carta i roba un altre objectiu personal.'
		},
		{
			type: 'reaction',
			trigger: 'gameStart',
			effects:
				'Escull un {perm-input kingdom}. Marca la casella {perm-input check} quan siguis coronat com a {king} del {kingdom} escollit.'
		},
		{
			type: 'reaction',
			trigger: 'gameEnd',
			effects: 'Si la casella està marcada, guanya {prestige 5}.'
		}
	]
} satisfies GoalData;
