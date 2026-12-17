import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Taverna', en: 'Tavern' },
	properties: ['land', 'food'],
	capabilities: [
		{
			type: 'reaction',
			trigger: 'turnStart',
			effects: { ca: 'Guanyar {intrigue 1}.', en: 'Gain {intrigue 1}.' }
		},
		{
			title: { ca: 'Una ronda per tots!', en: 'A round for everyone!' },
			type: 'action',
			cost: { gold: 1 },
			effects: {
				ca: "Roba una {tactic} per cada {kingdom-member}. Queda-te'n una i pasa la resta al següent {kingdom-member} en ordre de rellotge. Repetir els dos últims passos fins que tots els {kingdom-members} han robat una {tactic}.",
				en: 'Draw a {tactic} for each {kingdom-member}. Keep one and pass the rest to the next {kingdom-member} in clockwise order. Repeat the last two steps until all {kingdom-members} have drawn a {tactic}.'
			}
		}
	]
} satisfies AssetData;
