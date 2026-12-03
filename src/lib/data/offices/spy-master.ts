import type { OfficeData } from '#lib/models/cards';
import { getOfficeName } from '#lib/models/offices';

export default {
	title: getOfficeName('spy-master'),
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
				"La teva {vigilance} s'oposar a qualsevol {plot} al regne (no només els dirigits contra tu)."
		}
	]
} satisfies OfficeData;
