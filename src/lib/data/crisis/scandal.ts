import type { CrisisData } from '#lib/models/cards';

export default {
	title: 'Escàndol',
	test: '{intrigue}',
	challenge: {
		text: '{danger 1}',
		compute: () => 1
	},
	highestContributionReward: '{prestige 1}',
	penalty:
		'El regne pateix {stability -2}. Els jugadors amb més {infamy} del regne, sempre que en tinguin com a mínim 1, perden els seus {offices} i {prestige 1}.'
} satisfies CrisisData;
