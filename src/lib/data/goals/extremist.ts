import type { GoalData } from '#lib/models/cards';
import { kingdomGoalReaction } from '../reusable-definitions';

export default {
	title: 'Extremista',
	goalType: 'collective',
	capabilities: [
		kingdomGoalReaction(
			'Guanya {prestige} 3/4/5/6 segons el teu regne tingui 1/2/3/4 {kingdom-stats} amb valor 1 o 5.'
		)
	]
} satisfies GoalData;
