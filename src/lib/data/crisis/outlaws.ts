import type { CrisisData } from '#lib/models/cards';

export default {
	title: { ca: 'Bandolers', en: 'Outlaws' },
	test: { ca: '{strength}', en: '{strength}' },
	challenge: {
		text: { ca: '{danger 1}', en: '{danger 1}' },
		compute: () => 1
	},
	penalty: {
		ca: 'El regne pateix {wealth -1}. Els {kingdom-members} que menys hagin contribuit perden un {asset} {object} aleatori.',
		en: 'The kingdom suffers {wealth -1}. The {kingdom-members} who contributed the least lose a random {object} {asset}.'
	},
	highestContributionReward: {
		ca: '{prestige 1}, {power 2}',
		en: '{prestige 1}, {power 2}'
	}
} satisfies CrisisData;
