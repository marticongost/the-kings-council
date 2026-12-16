import type { AssetData } from '#lib/models/cards';

export default {
	title: 'Fill bastard',
	properties: ['retinue'],
	hidden: true,
	capabilities: [
		{
			title: 'Ocultar',
			type: 'secret',
			effects:
				'Resol un {plot} {input intrigue} (−1 per marca: {perm-input tally 4}) contra el teu regne. Si té èxit, guanyar {prestige 1}, marcar la casella "Ocult" i una casella; si ets detectat per 2+ {kingdom-members}, guanyar {infamy 1}. Amb la quarta marca, descarta aquest actiu.'
		},
		{
			type: 'reaction',
			trigger: 'endOfSecretsPhase',
			effects: `Ocult: {input check}. Si la casella està marcada, esborra-la; si no, {reveal} i {discard} aquest actiu.`
		}
	]
} satisfies AssetData;
