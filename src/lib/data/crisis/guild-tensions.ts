import type { CrisisData } from '#lib/models/cards';

export default {
	title: { ca: 'Tensions amb els gremis', en: 'Guild tensions' },
	test: { ca: '{power}', en: '{power}' },
	challenge: {
		text: { ca: '{danger 1}', en: '{danger 1}' },
		compute: () => 1
	},
	highestContributionReward: { ca: '{prestige 1}', en: '{prestige 1}' },
	penalty: {
		ca: 'El regne pateix {wealth -1}. Els jugadors que menys hagin contribuit perden la meitat del seu {gold}.',
		en: 'The kingdom suffers {wealth -1}. The players who contributed the least lose half their {gold}.'
	}
} satisfies CrisisData;
