import type { GoalData } from '#lib/models/cards';

export default {
	title: { ca: 'Heroic', en: 'Heroic' },
	goalType: 'personal',
	capabilities: [
		{
			type: 'reaction',
			trigger: 'afterResolvingAggression',
			effects: {
				ca: `Si has estat el major contribuent (o empatat al capdavant), afegeix una marca {perm-input tally 5}.`,
				en: 'If you have been the top contributor (or tied for the lead), add a mark {perm-input tally 5}.'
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
