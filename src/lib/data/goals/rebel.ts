import type { GoalData } from '#lib/models/cards';
import { kingdomGoalReaction } from '../reusable-definitions';

export default {
	title: 'Rebel',
	goalType: 'collective',
	capabilities: [
		{
			type: 'reaction',
			trigger: 'uprisingInOwnKingdom',
			effects: 'Afegeix una marca {perm-input tally 3}.'
		},
		kingdomGoalReaction('Guanya 3/4/5 {prestige} segons el número de marques que hagis col·locat.')
	]
} satisfies GoalData;
