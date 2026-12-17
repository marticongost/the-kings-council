import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Amant', en: 'Lover' },
	properties: ['illicit', 'retinue'],
	hidden: true,
	capabilities: [
		{
			type: 'reaction',
			trigger: 'whenAcquired',
			effects: { ca: 'Designar un {perm-input player}.', en: 'Designate a {perm-input player}.' }
		},
		{
			title: { ca: 'Ocultar', en: 'Hide' },
			type: 'secret',
			effects: {
				ca: `Resol un {plot} {input intrigue} (−1/marca: {perm-input tally 3}) contra el {player}. Si té èxit, robar-li {prestige 1}, marcar "Ocult" i la casella; si ets detectat, guanyar {infamy 1}.`,
				en: `Resolve a {plot} {input intrigue} (−1/mark: {perm-input tally 3}) against the {player}. On success, steal {prestige 1}, mark "Hidden" and the box; if detected, gain {infamy 1}.`
			}
		},
		{
			type: 'reaction',
			trigger: 'endOfSecretsPhase',
			effects: {
				ca: `Ocult: {input check}. Si la casella està marcada, esborrar-la; si no, {reveal} i {discard} aquest actiu.`,
				en: `Hidden: {input check}. If the box is marked, erase it; else {reveal} and {discard} this asset.`
			}
		}
	]
} satisfies AssetData;
