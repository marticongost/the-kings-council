import type { GoalData } from '#lib/models/cards';
import { kingdomGoalReaction } from '../reusable-definitions';

export default {
	title: { ca: 'Llibertari', en: 'Libertarian' },
	goalType: 'collective',
	capabilities: [
		kingdomGoalReaction({
			ca: 'Si el teu regne té 2 lleis en vigor, guanya {prestige 1}. Si en té 1, guanya {prestige 2}. Si no en té cap, guanya {prestige 3}.',
			en: 'If your kingdom has 2 laws in force, gain {prestige 1}. If it has 1, gain {prestige 2}. If it has none, gain {prestige 3}.'
		})
	]
} satisfies GoalData;
