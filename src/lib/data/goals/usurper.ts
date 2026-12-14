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
			trigger: 'gameEnd',
			effects:
				'Si durant la partida has estat coronat com a {king} del teu regne inicial, guanya {prestige 5}.'
		}
	]
} satisfies GoalData;
