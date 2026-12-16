import type { GoalData } from '#lib/models/cards';
import { kingdomGoalReaction } from '../reusable-definitions';

export default {
	title: 'Moderat',
	goalType: 'collective',
	capabilities: [
		kingdomGoalReaction(
			'Guanya {prestige} 1/2/4 segons el teu regne tingui 2/3/4 {kingdom-stats} a nivell 3.'
		)
	]
} satisfies GoalData;
