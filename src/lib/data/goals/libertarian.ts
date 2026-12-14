import type { GoalData } from '#lib/models/cards';
import { kingdomGoalReaction } from '../reusable-definitions';

export default {
	title: 'Llibertari',
	goalType: 'collective',
	capabilities: [
		kingdomGoalReaction(
			'Si el teu regne té 2 lleis en vigor, guanya {prestige 1}. Si en té 1, guanya {prestige 2}. Si no en té cap, guanya {prestige 3}.'
		)
	]
} satisfies GoalData;
