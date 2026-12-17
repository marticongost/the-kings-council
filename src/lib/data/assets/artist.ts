import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Artista', en: 'Artist' },
	properties: ['retinue', 'luxury'],
	capabilities: [
		{
			title: { ca: 'Inspiració', en: 'Inspiration' },
			type: 'action',
			cost: { faith: 3 },
			effects: {
				ca: 'Guanyar {prestige 1}. Marca una casella {perm-input tally 4} després de resoldre-la; cada casella marcada encareix el cost en 1 {faith}. No es pot usar amb les quatre marcades.',
				en: 'Gain {prestige 1}. Mark a box {perm-input tally 4} after resolving it; each marked box increases the cost by 1 {faith}. Cannot be used with all four marked.'
			}
		}
	]
} satisfies AssetData;
