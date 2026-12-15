import type { CrisisData } from '#lib/models/cards';
import { kingdomlessCrisisReaction } from '../reusable-definitions';

export default {
	title: 'Càstig diví',
	test: '{faith}',
	highestContributionReward: '{prestige 1}, {asset} {holy} aleatori',
	challenge: {
		text: 'Major {infamy} del {kingdom} (màxim 5)',
		compute: (state, kingdom) =>
			Math.min(
				5,
				Math.max(0, ...state.membersOf(kingdom.id).map((player) => player.resources.infamy))
			)
	},
	penalty:
		'-1 als {kingdom-stats}. Els {kingdom-members} que menys hagin contribuit perden els seus {assets} {magic} o {illicit}. Els {kingdom-members} amb més {infamy} perden {prestige 1}.',
	capabilities: [kingdomlessCrisisReaction()]
} satisfies CrisisData;
