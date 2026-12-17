import type { GoalData } from '#lib/models/cards';
import { kingdomGoalReaction } from '../reusable-definitions';

export default {
	title: { ca: 'Rebel', en: 'Rebel' },
	goalType: 'collective',
	capabilities: [
		{
			type: 'reaction',
			trigger: 'uprisingInOwnKingdom',
			effects: {
				ca: 'Afegeix una marca {perm-input tally 3}.',
				en: 'Add a mark {perm-input tally 3}.'
			}
		},
		kingdomGoalReaction({
			ca: 'Guanya 3/4/5 {prestige} segons el número de marques que hagis col·locat.',
			en: 'Gain 3/4/5 {prestige} depending on the number of marks you have placed.'
		})
	]
} satisfies GoalData;
