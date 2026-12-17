import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Fill bastard', en: 'Bastard child' },
	properties: ['retinue'],
	hidden: true,
	capabilities: [
		{
			title: { ca: 'Ocultar', en: 'Hide' },
			type: 'secret',
			effects: {
				ca: 'Resol un {plot} {input intrigue} (−1 per marca: {perm-input tally 4}) contra el teu regne. Si té èxit, guanyar {prestige 1}, marcar la casella "Ocult" i una casella; si ets detectat per 2+ {kingdom-members}, guanyar {infamy 1}. Amb la quarta marca, descarta aquest actiu.',
				en: 'Resolve a {plot} {input intrigue} (−1 per mark: {perm-input tally 4}) against your kingdom. On success, gain {prestige 1}, mark the "Hidden" box and one box; if you are detected by 2+ {kingdom-members}, gain {infamy 1}. With the fourth mark, discard this asset.'
			}
		},
		{
			type: 'reaction',
			trigger: 'endOfSecretsPhase',
			effects: {
				ca: `Ocult: {input check}. Si la casella està marcada, esborra-la; si no, {reveal} i {discard} aquest actiu.`,
				en: `Hidden: {input check}. If the box is marked, erase it; if not, {reveal} and {discard} this asset.`
			}
		}
	]
} satisfies AssetData;
