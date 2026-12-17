import type { CrisisData } from '#lib/models/cards';
import { kingdomlessCrisisNotice } from '../reusable-definitions';

export default {
	title: { ca: 'La bogeria del rei', en: "The king's madness" },
	test: { ca: '{intrigue}', en: '{intrigue}' },
	challenge: {
		text: { ca: '{kingdom-members} - 1', en: '{kingdom-members} - 1' },
		compute: (state, kingdom) => Math.max(0, state.membersOf(kingdom.id).length - 1)
	},
	highestContributionReward: {
		ca: '{prestige 1}, inicia una {succession-struggle}',
		en: '{prestige 1}, start a {succession-struggle}'
	},
	penalty: {
		ca: 'Els {kingdom-stats} intercanvien el seu valor amb el següent indicador. Els subdits passen les seves {tactics} i {offices} al següent {kingdom-member}.',
		en: 'The {kingdom-stats} swap their value with the next stat. Subjects pass their {tactics} and {offices} to the next {kingdom-member}.'
	},
	notice: kingdomlessCrisisNotice
} satisfies CrisisData;
