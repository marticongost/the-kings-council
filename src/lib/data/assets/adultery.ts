import type { AssetData } from '#lib/models/cards';

export default {
	title: 'Amant',
	properties: ['illicit', 'retinue'],
	hidden: true,
	capabilities: [
		{
			type: 'reaction',
			trigger: 'whenAcquired',
			effects: 'Escollir un {perm-input player}.'
		},
		{
			title: 'Ocultar',
			type: 'secret',
			effects:
				'Resol un {plot} {input intrigue} contra el {player} designat. Si té èxit, robar-li {prestige 1} i marcar "Ocult".'
		},
		{
			type: 'reaction',
			trigger: 'turnEnd',
			effects: `Ocult: {input check}. Si la casella està marcada, esborrar-la. Si no, guanyar {infamy 1} i {reveal} i {discard} aquest actiu.`
		}
	]
} satisfies AssetData;
