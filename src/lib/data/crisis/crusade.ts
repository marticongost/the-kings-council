import type { CrisisData } from '#lib/models/cards';

export default {
	title: { ca: 'Croada', en: 'Crusade' },
	test: { ca: '{faith} + {strength}', en: '{faith} + {strength}' },
	challenge: {
		text: { ca: '{danger 2}', en: '{danger 2}' },
		compute: () => 2
	},
	highestContributionReward: {
		ca: '{prestige 1}, {power 2}',
		en: '{prestige 1}, {power 2}'
	},
	penalty: {
		ca: 'El regne pateix {grace -1} i {might -1}. Els jugadors que menys hagin contribuit perden {power 2} i {faith 2}.',
		en: 'The kingdom suffers {grace -1} and {might -1}. The players who contributed the least lose {power 2} and {faith 2}.'
	}
} satisfies CrisisData;
