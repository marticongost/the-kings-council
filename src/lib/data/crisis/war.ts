import type { CrisisData } from '#lib/models/cards';

export default {
	title: { ca: 'Guerra', en: 'War' },
	test: { ca: '{might} + {strength}', en: '{might} + {strength}' },
	challenge: {
		text: { ca: '{danger 3}', en: '{danger 3}' },
		compute: () => 3
	},
	highestContributionReward: {
		ca: '{prestige 2}, robar carta ({land})',
		en: '{prestige 2}, draw a card ({land})'
	},
	penalty: {
		ca: "El regne pateix {stability -2}, {wealth -2} i {might -2}. Els jugadors que menys hagin contribuit perden {prestige 1} i un {asset} {land} aleatori per {third-rounding-up} dels punts pels que s'hagi fracassat.",
		en: 'The kingdom suffers {stability -2}, {wealth -2} and {might -2}. The players who contributed the least lose {prestige 1} and a random {land} {asset} for {third-rounding-up} of the points by which they failed.'
	}
} satisfies CrisisData;
