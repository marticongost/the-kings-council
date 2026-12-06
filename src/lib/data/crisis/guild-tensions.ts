import type { CrisisData } from '#lib/models/cards';

export default {
	title: 'Tensions amb els gremis',
	test: '{power}',
	challenge: {
		text: '{danger 1}',
		compute: () => 1
	},
	highestContributionReward: '{prestige 1}',
	penalty:
		'El regne pateix {wealth -1}. Els jugadors que menys hagin contribuit perden la meitat del seu {gold}.'
} satisfies CrisisData;
