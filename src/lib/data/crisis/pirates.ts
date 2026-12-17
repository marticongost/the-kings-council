import type { CrisisData } from '#lib/models/cards';

export default {
	title: { ca: 'Pirates', en: 'Pirates' },
	test: { ca: '{strength}', en: '{strength}' },
	challenge: {
		text: { ca: '{danger 2}', en: '{danger 2}' },
		compute: () => 2
	},
	highestContributionReward: {
		ca: '{prestige 1}, {power 2}',
		en: '{prestige 1}, {power 2}'
	},
	penalty: {
		ca: 'El regne pateix {wealth -1}. Els {kingdom-members} que menys hagin contribuit perden la meitat del seu {gold}.',
		en: 'The kingdom suffers {wealth -1}. The {kingdom-members} who contributed the least lose half their {gold}.'
	}
} satisfies CrisisData;
