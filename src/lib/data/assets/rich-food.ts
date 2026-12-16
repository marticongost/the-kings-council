import type { AssetData } from '#lib/models/cards';

export default {
	title: 'Menjars selectes',
	properties: ['object', 'food', 'luxury'],
	hidden: false,
	capabilities: [
		{
			title: 'Celebrar un banquet',
			type: 'action',
			cost: { gold: 2 },
			effects:
				'Guanyar {prestige 1}. Marca una casella {perm-input tally 4} després de resoldre-la; cada casella marcada encareix el cost en 1 {gold}. No es pot usar amb les quatre marcades.'
		},
		{
			title: 'Compartir',
			type: 'action',
			cost: { gold: '{kingdom-stat-friction}' },
			effects: 'El teu regne guanya {stability 1}. {discard} aquest actiu.'
		}
	]
} satisfies AssetData;
