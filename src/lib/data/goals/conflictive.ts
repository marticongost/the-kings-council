import type { GoalData } from '#lib/models/cards';

export default {
	title: 'Conflictiu',
	goalType: 'personal',
	capabilities: [
		{
			type: 'reaction',
			trigger: 'afterResolvingDuel',
			effects:
				'Si has declarat el duel i hi has assignat almenys un recurs, afegeix una marca {perm-input tally 5}.'
		},
		{
			type: 'reaction',
			trigger: 'gameEnd',
			effects: 'Guanya {prestige 1} per cada marca que hagis col·locat.'
		}
	]
} satisfies GoalData;
