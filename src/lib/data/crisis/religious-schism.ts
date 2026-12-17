import type { CrisisData } from '#lib/models/cards';

export default {
	title: { ca: 'Cisme religiós', en: 'Religious schism' },
	test: { ca: '{faith}', en: '{faith}' },
	challenge: {
		text: { ca: '{danger 2}', en: '{danger 2}' },
		compute: () => 2
	},
	highestContributionReward: {
		ca: '{prestige 1}, {power 2}',
		en: '{prestige 1}, {power 2}'
	},
	penalty: {
		ca: "El regne pateix {grace -2}. Els jugadors que menys hagin contribuit perden un {any} per cada punt pel que s'hagi fracassat.",
		en: 'The kingdom suffers {grace -2}. The players who contributed the least lose one {any} for each point by which they failed.'
	}
} satisfies CrisisData;
