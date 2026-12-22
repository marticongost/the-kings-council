import { type TacticData } from '#lib/models/cards';

export default {
	title: { ca: 'Incursió', en: 'Raid' },
	copies: 3,
	discardBonus: { strength: 1 },
	properties: ['agression'],
	capabilities: [
		{
			type: 'action',
			effects: {
				ca: 'Resol un {duel} {strength} contra un {player}. Si guanyes, {exhaust} una de les seves {land} {visible}.',
				en: 'Resolve a {duel} {strength} against a {player}. If you win, {exhaust} one of their {land} {visible}.'
			}
		}
	]
} satisfies TacticData;
