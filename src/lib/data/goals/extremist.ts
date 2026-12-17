import type { GoalData } from '#lib/models/cards';
import { kingdomGoalReaction } from '../reusable-definitions';

export default {
	title: { ca: 'Extremista', en: 'Extremist' },
	goalType: 'collective',
	capabilities: [
		kingdomGoalReaction({
			ca: 'Guanya {prestige} 3/4/5/6 segons el teu regne tingui 1/2/3/4 {kingdom-stats} amb valor 1 o 5.',
			en: 'Gain {prestige} 3/4/5/6 depending on whether your kingdom has 1/2/3/4 {kingdom-stats} with a value of 1 or 5.'
		})
	]
} satisfies GoalData;
