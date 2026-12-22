import { type TacticData } from '#lib/models/cards';

export default {
	title: { ca: 'Devastar', en: 'Devastate' },
	copies: 2,
	discardBonus: { strength: 1 },
	properties: ['agression'],
	capabilities: [
		{
			type: 'action',
			cost: { strength: 2 },
			effects: {
				ca: 'Resol un {duel} {strength} contra un {player}. Si guanyes, {discard} una de les seves {land} {visible}.',
				en: 'Resolve a {duel} {strength} against a {player}. If you win, {discard} one of their {land} {visible}.'
			}
		}
	]
} satisfies TacticData;
