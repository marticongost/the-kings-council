import type { CrisisData } from '#lib/models/cards';

export default {
	title: { ca: 'Plaga', en: 'Plague' },
	test: { ca: '{any}', en: '{any}' },
	challenge: {
		text: { ca: '{danger 3}', en: '{danger 3}' },
		compute: () => 3
	},
	highestContributionReward: { ca: '{prestige 1}', en: '{prestige 1}' },
	penalty: {
		ca: 'El regne pateix {stability -1} i {wealth -1}. Els {kingdom-members} perden la meitat de les seves cartes {retinue} (arrodonint cap a dalt), seleccionades aleatòriament.',
		en: 'The kingdom suffers {stability -1} and {wealth -1}. The {kingdom-members} lose half their {retinue} cards (rounding up), chosen at random.'
	}
} satisfies CrisisData;
