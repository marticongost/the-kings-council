import type { GoalData } from '#lib/models/cards';
import { kingdomGoalReaction } from '../reusable-definitions';

export default {
	title: 'Heretge',
	goalType: 'collective',
	capabilities: [
		kingdomGoalReaction(
			'Guanya {prestige 3} si {grace} del teu regne és 2, o {prestige 5} si és 1.'
		)
	]
} satisfies GoalData;
