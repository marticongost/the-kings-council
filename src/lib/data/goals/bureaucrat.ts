import type { GoalData } from '#lib/models/cards';
import { kingdomGoalReaction } from '../reusable-definitions';

export default {
	title: { ca: 'Buròcrata', en: 'Bureaucrat' },
	goalType: 'collective',
	capabilities: [
		kingdomGoalReaction({
			ca: 'Guanya {prestige 1} per cada llei en vigor que el teu regne tingui (màxim 4).',
			en: 'Gain {prestige 1} for each law in force in your kingdom (maximum 4).'
		})
	]
} satisfies GoalData;
