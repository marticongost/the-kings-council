import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Menjars selectes', en: 'Fine foods' },
	properties: ['object', 'food', 'luxury'],
	hidden: false,
	capabilities: [
		{
			title: { ca: 'Celebrar un banquet', en: 'Hold a banquet' },
			type: 'action',
			cost: { gold: 2 },
			effects: {
				ca: 'Guanyar {prestige 1}. Marca una casella {perm-input tally 4} després de resoldre-la; cada casella marcada encareix el cost en 1 {gold}. No es pot usar amb les quatre marcades.',
				en: 'Gain {prestige 1}. Mark a box {perm-input tally 4} after resolving it; each marked box increases the cost by 1 {gold}. Cannot be used with all four marked.'
			}
		}
	]
} satisfies AssetData;
