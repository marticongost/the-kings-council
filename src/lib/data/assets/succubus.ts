import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Súcube', en: 'Succubus' },
	properties: ['retinue', 'magic'],
	hidden: true,
	capabilities: [
		{
			title: { ca: 'Satisfer', en: 'Satisfy' },
			type: 'secret',
			cost: { any: 1 },
			effects: {
				ca: 'Marca "Satisfet" i una casella {perm-input tally 2,2,2,2}.',
				en: 'Mark "Satisfied" and one box {perm-input tally 2,2,2,2}.'
			}
		},
		{
			type: 'reaction',
			trigger: 'endOfSecretsPhase',
			effects: {
				ca: `Satisfet: {input check}. Si la casella està marcada, esborra-la; si no, guanyar {infamy 1} i {discard} aquest actiu.`,
				en: 'Satisfied: {input check}. If the box is marked, erase it; if not, gain {infamy 1} and {discard} this asset.'
			}
		},
		{
			type: 'reaction',
			trigger: 'gameEnd',
			effects: {
				ca: 'Guanyar {prestige 1} per cada grup complet que hagis emplenat.',
				en: 'Gain {prestige 1} for each complete group you have filled.'
			}
		}
	]
} satisfies AssetData;
