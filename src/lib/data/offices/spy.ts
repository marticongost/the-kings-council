import type { OfficeData } from '#lib/models/cards';
import { getOfficeName } from '#lib/models/offices';

export default {
	title: getOfficeName('spy'),
	capabilities: [
		{
			title: 'Ulls del regne',
			type: 'constant',
			effects: 'Reparteixes la {intrigue-label} produida pel regne.'
		},
		{
			title: 'Contraespionatge',
			type: 'constant',
			effects:
				"La teva {vigilance} s'oposa a qualsevol {plot} dirigit a jugadors del teu regne (no només els dirigits contra tu). A més, et permet intentar detectar {plots} dirigits contra altres {kingdoms} o els seus membres."
		},
		{
			title: 'Maquinacions',
			type: 'action',
			cost: { intrigue: 1 },
			effects: 'Guanyar una {tactic}.'
		}
	]
} satisfies OfficeData;
