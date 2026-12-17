import type { CrisisData } from '#lib/models/cards';

export default {
	title: { ca: 'Immigració', en: 'Immigration' },
	test: { ca: '{power} + {gold}', en: '{power} + {gold}' },
	challenge: {
		text: { ca: '{danger 2}', en: '{danger 2}' },
		compute: () => 2
	},
	penalty: {
		ca: 'El regne pateix {stability -1}. Els {kingdom-members} que menys hagin contribuit perden tot el seu {power}.',
		en: 'The kingdom suffers {stability -1}. The {kingdom-members} who contributed the least lose all their {power}.'
	},
	highestContributionReward: {
		ca: '{prestige 1}, {power 2}',
		en: '{prestige 1}, {power 2}'
	}
} satisfies CrisisData;
