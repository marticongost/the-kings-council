import type { AssetData } from '#lib/models/cards';

export default {
	title: 'Súcube',
	properties: ['retinue', 'magic'],
	hidden: true,
	capabilities: [
		{
			title: 'Satisfer',
			type: 'secret',
			cost: { any: 1 },
			effects: 'Marca "Satisfet" i una casella {perm-input tally 2,2,2,2}.'
		},
		{
			type: 'reaction',
			trigger: 'endOfSecretsPhase',
			effects: `Satisfet: {input check}. Si la casella està marcada, esborra-la; si no, guanyar {infamy 1} i {discard} aquest actiu.`
		},
		{
			type: 'reaction',
			trigger: 'gameEnd',
			effects: 'Guanyar {prestige 1} per cada grup complet que hagis emplenat.'
		}
	]
} satisfies AssetData;
