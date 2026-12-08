import type { OfficeData } from '#lib/models/cards';
import { getOfficeName } from '#lib/models/offices';

export default {
	title: `${getOfficeName('spy')} (secrets)`,
	hidden: true,
	capabilities: [
		{
			title: 'Fer la vista grossa',
			type: 'indication',
			effects: 'Exclou els següents jugadors de la teva vigilància: {input kingdom-members}'
		},
		{
			title: 'Conspirar',
			type: 'secret',
			cost: { intrigue: '{kingdom-stat-friction}' },
			effects:
				'Resoldre un {plot} {input intrigue} contra el teu regne. Si té èxit, incrementar {input kingdom-stat} en 1, disminuir {input kingdom-stat} en 1.'
		}
	]
} satisfies OfficeData;
