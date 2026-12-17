import type { GoalData } from '#lib/models/cards';

export default {
	title: { ca: 'Llengua de plata', en: 'Silver Tongue' },
	goalType: 'personal',
	capabilities: [
		{
			type: 'reaction',
			trigger: 'afterVoting',
			effects: {
				ca: 'Si la teva opció ha estat la guanyadora, afegeix una marca {perm-input tally 5}.',
				en: 'If your option was the winning one, add a mark {perm-input tally 5}.'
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
