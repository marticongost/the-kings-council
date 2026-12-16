import type { GoalData } from '#lib/models/cards';

export default {
	title: 'Acumulador',
	goalType: 'personal',
	capabilities: [
		{
			type: 'reaction',
			trigger: 'gameEnd',
			effects:
				'Guanya 2/3/5 {prestige} si la suma dels teus recursos (excepte {prestige} i {infamy}) és 20-24/25-29/30+.'
		}
	]
} satisfies GoalData;
