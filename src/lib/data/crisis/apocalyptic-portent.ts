import type { CrisisData } from '#lib/models/cards';

export default {
	title: { ca: 'Senyal apocalíptica', en: 'Apocalyptic portent' },
	test: { ca: '{faith}', en: '{faith}' },
	challenge: {
		text: {
			ca: '{danger 2}. Els {kingdom-members} perden {faith 1}.',
			en: '{danger 2}. The {kingdom-members} lose {faith 1}.'
		},
		compute: () => 2
	},
	highestContributionReward: { ca: '{prestige 2}', en: '{prestige 2}' },
	penalty: {
		ca: '-1 als {kingdom-stats}. Els jugadors que menys hagin contribuit perden {prestige 1} i tots els seus {assets} {holy}.',
		en: '-1 to the {kingdom-stats}. The players who contributed the least lose {prestige 1} and all their {assets} {holy}.'
	}
} satisfies CrisisData;
