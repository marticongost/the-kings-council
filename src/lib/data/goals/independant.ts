import type { GoalData } from '#lib/models/cards';

export default {
	title: 'Independent',
	goalType: 'collective',
	capabilities: [
		{
			type: 'reaction',
			trigger: 'turnEnd',
			effects: 'Si no formes part de cap reialme, afegeix una marca {perm-input tally 2,2,2,1,1}.'
		},
		{
			type: 'reaction',
			trigger: 'gameEnd',
			effects:
				'Guanya {prestige 1} per cada grup complet que hagis emplenat, i {prestige 1} extra si els has emplenat tots.'
		}
	]
} satisfies GoalData;
