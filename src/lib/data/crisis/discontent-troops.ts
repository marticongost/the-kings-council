import type { CrisisData } from '#lib/models/cards';

export default {
	title: { ca: 'Malestar entre les tropes', en: 'Discontent among the troops' },
	test: { ca: '{gold}', en: '{gold}' },
	challenge: {
		text: { ca: '{danger 1}', en: '{danger 1}' },
		compute: () => 1
	},
	highestContributionReward: { ca: '{prestige 1}', en: '{prestige 1}' },
	penalty: {
		ca: 'El regne pateix {might -1}. Els {kingdom-members} que menys hagin contribuit perden tota la seva {strength}.',
		en: 'The kingdom suffers {might -1}. The {kingdom-members} who contributed the least lose all their {strength}.'
	}
} satisfies CrisisData;
