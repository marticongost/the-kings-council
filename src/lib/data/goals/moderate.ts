import type { GoalData } from '#lib/models/cards';
import { kingdomGoalReaction } from '../reusable-definitions';

export default {
	title: 'Moderat',
	goalType: 'collective',
	capabilities: [
		kingdomGoalReaction(
			'Si el teu regne té 2 indicadors a nivell 3, guanya {prestige 1}. Si en té 3, guanya {prestige 2}. Si els té tots 4, guanya {prestige 3}.'
		)
	]
} satisfies GoalData;
