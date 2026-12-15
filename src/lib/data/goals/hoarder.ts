import type { GoalData } from '#lib/models/cards';

export default {
	title: 'Acumulador',
	goalType: 'personal',
	capabilities: [
		{
			type: 'reaction',
			trigger: 'gameEnd',
			effects: 'Guanya 2/3/4 {prestige} si acabes la partida amb 4-5/6-7/8 {any}.'
		}
	]
} satisfies GoalData;
