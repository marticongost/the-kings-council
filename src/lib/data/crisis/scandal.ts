import type { CrisisData } from '#lib/models/cards';

export default {
	title: { ca: 'Escàndol', en: 'Scandal' },
	test: { ca: '{intrigue}', en: '{intrigue}' },
	challenge: {
		text: { ca: '{danger 1}', en: '{danger 1}' },
		compute: () => 1
	},
	highestContributionReward: { ca: '{prestige 1}', en: '{prestige 1}' },
	penalty: {
		ca: 'El regne pateix {stability -1}. Els jugadors amb més {infamy} del regne, sempre que en tinguin com a mínim 1, perden els seus {offices} i {prestige 1}.',
		en: 'The kingdom suffers {stability -1}. The players with the most {infamy} in the kingdom, as long as they have at least 1, lose their {offices} and {prestige 1}.'
	}
} satisfies CrisisData;
