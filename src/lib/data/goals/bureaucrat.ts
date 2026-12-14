import type { GoalData } from '#lib/models/cards';
import { kingdomGoalReaction } from '../reusable-definitions';

export default {
	title: 'Buròcrata',
	goalType: 'collective',
	capabilities: [
		kingdomGoalReaction(
			'Guanya {prestige 1} per cada llei en vigor que el teu regne tingui (màxim 4).'
		)
	]
} satisfies GoalData;
