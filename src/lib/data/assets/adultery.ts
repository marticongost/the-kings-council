import type { AssetData } from '#lib/models/cards';

export default {
	title: 'Amant',
	properties: ['illicit', 'retinue'],
	hidden: true,
	capabilities: [
		{
			type: 'reaction',
			trigger: 'whenAcquired',
			effects: 'Designar un {perm-input player}.'
		},
		{
			title: 'Ocultar',
			type: 'secret',
			effects: `Resol un {plot} {input intrigue} (−1/marca: {perm-input tally 3}) contra el {player}. Si té èxit, robar-li {prestige 1}, marcar "Ocult" i la casella; si ets detectat, guanyar {infamy 1}.`
		},
		{
			type: 'reaction',
			trigger: 'endOfSecretsPhase',
			effects: `Ocult: {input check}. Si la casella està marcada, esborrar-la; si no, {reveal} i {discard} aquest actiu.`
		}
	]
} satisfies AssetData;
