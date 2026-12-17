import type { GoalData } from '#lib/models/cards';

export default {
	title: { ca: 'Independent', en: 'Independent' },
	goalType: 'collective',
	capabilities: [
		{
			type: 'reaction',
			trigger: 'turnEnd',
			effects: {
				ca: 'Si no formes part de cap reialme, afegeix una marca {perm-input tally 2,2,2,1,1}.',
				en: 'If you are not part of any kingdom, add a mark {perm-input tally 2,2,2,1,1}.'
			}
		},
		{
			type: 'reaction',
			trigger: 'gameEnd',
			effects: {
				ca: 'Guanya {prestige 1} per cada grup complet que hagis emplenat, i {prestige 1} extra si els has emplenat tots.',
				en: 'Gain {prestige 1} for each complete group you have filled in, and an extra {prestige 1} if you have filled in all of them.'
			}
		}
	]
} satisfies GoalData;
