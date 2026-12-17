import type { GoalData } from '#lib/models/cards';

export default {
	title: { ca: 'Mandrós', en: 'Lazy' },
	goalType: 'personal',
	capabilities: [
		{
			type: 'reaction',
			trigger: 'afterResolvingCrisis',
			effects: {
				ca: 'Si no has contribuit a la crisi, afegeix una marca {perm-input tally 4}.',
				en: 'If you have not contributed to the crisis, add a mark {perm-input tally 4}.'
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
