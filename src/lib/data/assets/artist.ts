import type { AssetData } from '#lib/models/cards';

export default {
	title: 'Artista',
	properties: ['retinue', 'luxury'],
	capabilities: [
		{
			title: 'Inspiració',
			type: 'action',
			cost: { faith: 3 },
			effects:
				'Guanyar {prestige 1}. Marca una casella {perm-input tally 4} després de resoldre-la; cada casella marcada encareix el cost en 1 {faith}. No es pot usar amb les quatre marcades.'
		}
	]
} satisfies AssetData;
