import type { GoalData } from '#lib/models/cards';
import { kingdomGoalReaction } from '../reusable-definitions';

export default {
	title: { ca: 'Heretge', en: 'Heretic' },
	goalType: 'collective',
	capabilities: [
		kingdomGoalReaction({
			ca: 'Guanya {prestige 3} si {grace} del teu regne és 2, o {prestige 5} si és 1.',
			en: "Gain {prestige 3} if your kingdom's {grace} is 2, or {prestige 5} if it is 1."
		})
	]
} satisfies GoalData;
