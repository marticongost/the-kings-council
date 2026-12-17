import type { CrisisData } from '#lib/models/cards';

export default {
	title: { ca: 'Tensions amb la noblesa', en: 'Noble tensions' },
	test: { ca: '{power}', en: '{power}' },
	challenge: {
		text: { ca: '{danger 2}', en: '{danger 2}' },
		compute: () => 2
	},
	highestContributionReward: { ca: '{prestige 1}', en: '{prestige 1}' },
	penalty: {
		ca: 'El regne pateix {stability -1} i es descarten totes les lleis en vigor. Els jugadors que menys hagin contribuit perden {prestige 1}.',
		en: 'The kingdom suffers {stability -1} and all laws in force are discarded. The players who contributed the least lose {prestige 1}.'
	}
} satisfies CrisisData;
