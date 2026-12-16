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
		}
	]
} satisfies AssetData;
