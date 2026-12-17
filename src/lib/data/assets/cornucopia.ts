import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Cornucòpia', en: 'Cornucopia' },
	properties: ['magic', 'object', 'food'],
	hidden: true,
	capabilities: [
		{
			title: { ca: 'Abundància', en: 'Abundance' },
			type: 'secret',
			cost: { power: '3 + {kingdom-stat-friction}' },
			effects: {
				ca: 'Guanyar {prestige 1}. El teu regne guanya {wealth 1}. Marca una casella {perm-input tally 3} després de resoldre-la; cada casella marcada encareix el cost en 1 {power}. No es pot usar amb les tres marcades.',
				en: 'Gain {prestige 1}. Your kingdom gains {wealth 1}. Mark a box {perm-input tally 3} after resolving it; each marked box increases the cost by 1 {power}. Cannot be used with all three marked.'
			}
		}
	]
} satisfies AssetData;
