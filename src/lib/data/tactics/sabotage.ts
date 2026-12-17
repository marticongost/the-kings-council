import { type TacticData } from '#lib/models/cards';

export default {
	title: { ca: 'Sabotatge', en: 'Sabotage' },
	copies: 2,
	discardBonus: { intrigue: 1 },
	properties: ['machination'],
	capabilities: [
		{
			title: { ca: 'Un lamentable accident...', en: 'A regrettable accident...' },
			type: 'secret',
			effects: {
				ca: 'Resol un {plot} {input intrigue} contra {input player}; si té èxit, {disable} un dels seus {assets} {visible}. Si ets detectat guanya {infamy 1}.',
				en: 'Resolve a {plot} {input intrigue} against {input player}; if it succeeds, {disable} one of their {assets} {visible}. If you are detected, gain {infamy 1}.'
			}
		}
	]
} satisfies TacticData;
