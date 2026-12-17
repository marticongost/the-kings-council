import type { CrisisData } from '#lib/models/cards';
import { kingdomlessCrisisNotice } from '../reusable-definitions';

export default {
	title: { ca: 'Invasió', en: 'Invasion' },
	test: { ca: '{strength}', en: '{strength}' },
	challenge: {
		text: {
			ca: '{wealth} - 2 (mínim 1)',
			en: '{wealth} - 2 (minimum 1)'
		},
		compute: (_state, kingdom) => Math.max(1, kingdom.stats.wealth - 2)
	},
	penalty: {
		ca: "El regne pateix {wealth -1} i {might -1}. Cada {kingdom-member} perd un {asset} aleatori per cada fracció de 3 punts pels que s'hagi fracassat (arrodonint amunt).",
		en: 'The kingdom suffers {wealth -1} and {might -1}. Each {kingdom-member} loses one random {asset} for each fraction of 3 points by which they failed (rounding up).'
	},
	highestContributionReward: { ca: '{prestige 1}', en: '{prestige 1}' },
	notice: kingdomlessCrisisNotice
} satisfies CrisisData;
