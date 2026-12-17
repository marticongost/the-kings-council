import type { GoalData } from '#lib/models/cards';

export default {
	title: { ca: 'Conflictiu', en: 'Conflictive' },
	goalType: 'personal',
	capabilities: [
		{
			type: 'reaction',
			trigger: 'afterResolvingDuel',
			effects: {
				ca: 'Si has declarat el duel i hi has assignat almenys un recurs, afegeix una marca {perm-input tally 5}.',
				en: 'If you have declared the duel and assigned at least one resource to it, add a mark {perm-input tally 5}.'
			}
		},
		{
			type: 'reaction',
			trigger: 'gameEnd',
			effects: {
				ca: 'Guanya {prestige 1} per cada marca que hagis col·locat.',
				en: 'Gain {prestige 1} for each mark you have placed.'
			}
		}
	]
} satisfies GoalData;
