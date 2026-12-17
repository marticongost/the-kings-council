import type { CrisisData } from '#lib/models/cards';
import { kingdomlessCrisisNotice } from '../reusable-definitions';

export default {
	title: { ca: 'Càstig diví', en: 'Divine punishment' },
	test: { ca: '{faith}', en: '{faith}' },
	highestContributionReward: {
		ca: '{prestige 1}, {asset} {holy} aleatori',
		en: '{prestige 1}, random {holy} {asset}'
	},
	challenge: {
		text: {
			ca: 'Major {infamy} del {kingdom} (màxim 5)',
			en: 'Highest {infamy} in the {kingdom} (maximum 5)'
		},
		compute: (state, kingdom) =>
			Math.min(
				5,
				Math.max(0, ...state.membersOf(kingdom.id).map((player) => player.resources.infamy))
			)
	},
	penalty: {
		ca: '-1 als {kingdom-stats}. Els {kingdom-members} que menys hagin contribuit perden els seus {assets} {magic} o {illicit}. Els {kingdom-members} amb més {infamy} perden {prestige 1}.',
		en: '-1 to the {kingdom-stats}. The {kingdom-members} who contributed the least lose their {magic} or {illicit} {assets}. The {kingdom-members} with the most {infamy} lose {prestige 1}.'
	},
	notice: kingdomlessCrisisNotice
} satisfies CrisisData;
