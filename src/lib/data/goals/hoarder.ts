import type { GoalData } from '#lib/models/cards';

export default {
	title: { ca: 'Acumulador', en: 'Hoarder' },
	goalType: 'personal',
	capabilities: [
		{
			type: 'reaction',
			trigger: 'gameEnd',
			effects: {
				ca: 'Guanya 2/3/5 {prestige} si la suma dels teus recursos (excepte {prestige} i {infamy}) és 20-24/25-29/30+.',
				en: 'Gain 2/3/5 {prestige} if the sum of your resources (except {prestige} and {infamy}) is 20-24/25-29/30+.'
			}
		}
	]
} satisfies GoalData;
