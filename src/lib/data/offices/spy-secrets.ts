import type { OfficeData } from '#lib/models/cards';

export default {
	title: { ca: 'Espia (secrets)', en: 'Spy (secrets)' },
	hidden: true,
	capabilities: [
		{
			title: { ca: 'Fer la vista grossa', en: 'Turn a Blind Eye' },
			type: 'indication',
			effects: {
				ca: 'Exclou els següents jugadors de la teva vigilància: {input kingdom-members}',
				en: 'Exclude the following players from your vigilance: {input kingdom-members}'
			}
		},
		{
			title: { ca: 'Conspirar', en: 'Conspire' },
			type: 'secret',
			effects: {
				ca: 'Resoldre un {plot} {input intrigue} contra el teu regne. Si té èxit, incrementar {input kingdom-stat} en 1 i disminuir {input kingdom-stat} en 1 (has de pagar {intrigue}={kingdom-stat-friction}). Si ets detectat per 2+ {kingdom-members}, guanya {infamy 1}.',
				en: 'Resolve a {plot} {input intrigue} against your kingdom. If successful, increase {input kingdom-stat} by 1 and decrease {input kingdom-stat} by 1 (you must pay {intrigue}={kingdom-stat-friction}). If you are detected by 2+ {kingdom-members}, gain {infamy 1}.'
			}
		}
	]
} satisfies OfficeData;
