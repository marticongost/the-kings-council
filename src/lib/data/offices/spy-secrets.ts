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
			effects:
				'Resoldre un {plot} {input intrigue} contra el teu regne. Si té èxit, incrementar {input kingdom-stat} en 1 i disminuir {input kingdom-stat} en 1 (has de pagar {intrigue}={kingdom-stat-friction}). Si ets detectat per 2+ {kingdom-members}, guanya {infamy 1}.'
		}
	]
} satisfies OfficeData;
