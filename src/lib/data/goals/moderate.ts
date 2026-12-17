import type { GoalData } from '#lib/models/cards';
import { kingdomGoalReaction } from '../reusable-definitions';

export default {
	title: { ca: 'Moderat', en: 'Moderate' },
	goalType: 'collective',
	capabilities: [
		kingdomGoalReaction({
			ca: 'Guanya {prestige} 1/2/4 segons el teu regne tingui 2/3/4 {kingdom-stats} a nivell 3.',
			en: 'Gain {prestige} 1/2/4 depending on whether your kingdom has 2/3/4 {kingdom-stats} at level 3.'
		})
	]
} satisfies GoalData;
