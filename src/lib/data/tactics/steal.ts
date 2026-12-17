import { type TacticData } from '#lib/models/cards';

export default {
	title: { ca: 'Robar', en: 'Steal' },
	copies: 2,
	discardBonus: { intrigue: 1 },
	properties: ['machination'],
	capabilities: [
		{
			type: 'secret',
			effects: {
				ca: "Resol un {plot} {input intrigue} contra {input player}; si té èxit, el director de joc et revela dues de les seves cartes {tactic} i/o {object}, escollides aleatòriament, i pots quedar-te'n una. Si ets detectat guanya {infamy 1}.",
				en: 'Resolve a {plot} {input intrigue} against {input player}; if it succeeds, the game master reveals two of their {tactic} and/or {object} cards, chosen at random, and you may keep one. If you are detected, gain {infamy 1}.'
			}
		}
	]
} satisfies TacticData;
