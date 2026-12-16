import type { AssetData } from '#lib/models/cards';

export default {
	title: 'Taverna',
	properties: ['land', 'food'],
	capabilities: [
		{
			type: 'reaction',
			trigger: 'turnStart',
			effects: 'Guanyar {intrigue 1}.'
		},
		{
			title: 'Una ronda per tots!',
			type: 'action',
			cost: { gold: 1 },
			effects:
				"Roba una {tactic} per cada {kingdom-member}. Queda-te'n una i passa la resta al següent {kingdom-member} en ordre de rellotge. Repetir els dos últims passos fins que tots els {kingdom-members} han robat una {tactic}."
		}
	]
} satisfies AssetData;
