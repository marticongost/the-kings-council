import type { CrisisData } from '#lib/models/cards';
import { kingdomlessCrisisNotice } from '../reusable-definitions';

export default {
	title: { ca: 'Rebel·lió', en: 'Rebellion' },
	test: { ca: '{strength}', en: '{strength}' },
	challenge: {
		text: {
			ca: '4 - {stability} (mínim 1)',
			en: '4 - {stability} (minimum 1)'
		},
		compute: (_state, kingdom) => Math.max(1, 4 - kingdom.stats.stability)
	},
	highestContributionReward: { ca: '{prestige 1}', en: '{prestige 1}' },
	penalty: {
		ca: '{stability -2}. Els {kingdom-members} que menys hagin contribuit perden una {tactic} aleatòria.',
		en: '{stability -2}. The {kingdom-members} who contributed the least lose a random {tactic}.'
	},
	notice: kingdomlessCrisisNotice
} satisfies CrisisData;
