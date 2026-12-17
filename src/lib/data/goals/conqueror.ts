import type { GoalData } from '#lib/models/cards';

export default {
	title: { ca: 'Conqueridor', en: 'Conqueror' },
	goalType: 'personal',
	capabilities: [
		{
			type: 'reaction',
			trigger: 'afterResolvingAggression',
			effects: {
				ca: `Si has estat l'instigador de l'agressió i has guanyat un duel de {strength}, afegeix una marca {perm-input tally 3}.`,
				en: 'If you have been the instigator of the aggression and have won a {strength} duel, add a mark {perm-input tally 3}.'
			}
		},
		{
			type: 'reaction',
			trigger: 'gameEnd',
			effects: {
				ca: 'Guanya 1/3/5 {prestige} segons les marques que hagis col·locat.',
				en: 'Gain 1/3/5 {prestige} depending on the marks you have placed.'
			}
		}
	]
} satisfies GoalData;
