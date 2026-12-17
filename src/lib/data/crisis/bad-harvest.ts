import type { CrisisData } from '#lib/models/cards';

export default {
	title: { ca: 'Mala collita', en: 'Bad harvest' },
	test: { ca: '{gold}', en: '{gold}' },
	challenge: {
		text: { ca: '{danger 1}', en: '{danger 1}' },
		compute: () => 1
	},
	highestContributionReward: { ca: '{prestige 1}', en: '{prestige 1}' },
	penalty: {
		ca: 'El regne pateix {wealth -2}.',
		en: 'The kingdom suffers {wealth -2}.'
	}
} satisfies CrisisData;
