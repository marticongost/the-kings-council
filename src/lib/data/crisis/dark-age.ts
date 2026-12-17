import type { CrisisData } from '#lib/models/cards';
import { kingdomStatTypes } from '#lib/models/kingdomstats';
import { kingdomlessCrisisNotice } from '../reusable-definitions';

export default {
	title: { ca: 'Era fosca', en: 'Dark age' },
	test: { ca: '{any}', en: '{any}' },
	challenge: {
		text: {
			ca: '{danger 1} per cada {kingdom-stat} amb valor < 3',
			en: '{danger 1} for each {kingdom-stat} with a value < 3'
		},
		compute: (_state, kingdom) => {
			let danger = 0;
			for (const stat of kingdomStatTypes) {
				if (kingdom.stats[stat] < 3) {
					danger++;
				}
			}
			return danger;
		}
	},
	highestContributionReward: {
		ca: '{prestige 1}, incrementar un {kingdom-stat}',
		en: '{prestige 1}, increase a {kingdom-stat}'
	},
	penalty: {
		ca: 'Els {kingdom-stats} > 3 es redueixen a 3. Durant la següent fase de producció el {kingdom} produeix {half-rounding-down} dels recursos.',
		en: 'The {kingdom-stats} > 3 are reduced to 3. During the next production phase the {kingdom} produces {half-rounding-down} of the resources.'
	},
	notice: kingdomlessCrisisNotice
} satisfies CrisisData;
