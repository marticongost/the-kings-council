import type { CrisisData } from '#lib/models/cards';

export default {
	title: { ca: 'Conspiració estrangera', en: 'Foreign conspiracy' },
	test: { ca: '{intrigue}', en: '{intrigue}' },
	challenge: {
		text: { ca: '{danger 2}', en: '{danger 2}' },
		compute: () => 2
	},
	highestContributionReward: { ca: '{prestige 1}', en: '{prestige 1}' },
	penalty: {
		ca: "El regne pateix -1 al seu {kingdom-stat} més baix (en cas d'empat el {king} decideix entre els indicadors més baixos). Els jugadors que menys hagin contribuit perden tot el seu {power}.",
		en: 'The kingdom suffers -1 to its lowest {kingdom-stat} (in case of a tie the {king} decides among the lowest stats). The players who contributed the least lose all their {power}.'
	}
} satisfies CrisisData;
