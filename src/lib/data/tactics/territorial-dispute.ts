import { type TacticData } from '#lib/models/cards';

export default {
	title: { ca: 'Disputa territorial', en: 'Territorial dispute' },
	copies: 3,
	discardBonus: { strength: 1 },
	properties: ['agression'],
	capabilities: [
		{
			type: 'action',
			cost: { power: 1 },
			effects: {
				ca: 'Resol un {duel} {strength} contra un {player}. Si guanyes, roba una de les seves {land} {visible}.',
				en: 'Resolve a {duel} {strength} against a {player}. If you win, steal one of their {land} {visible}.'
			}
		}
	]
} satisfies TacticData;
