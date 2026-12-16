import type { AssetData } from '#lib/models/cards';

export default {
	title: 'Cornucòpia',
	properties: ['magic', 'object', 'food'],
	hidden: true,
	capabilities: [
		{
			title: 'Abundància',
			type: 'secret',
			cost: { power: '3 + {kingdom-stat-friction}' },
			effects:
				'Guanyar {prestige 1}. El teu regne guanya {stability 1}. Marca una casella {perm-input tally 3} després de resoldre-la; cada casella marcada encareix el cost en 1 {power}. No es pot usar amb les tres marcades.'
		}
	]
} satisfies AssetData;
