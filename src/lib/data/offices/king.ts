import type { OfficeData } from '#lib/models/cards';
import { getOfficeName } from '#lib/models/offices';

export default {
	title: getOfficeName('king'),
	capabilities: [
		{
			type: 'reaction',
			trigger: 'turnStart',
			effects: 'Reparteix {favour} igual a {kingdom-members} - 2 entre els teus súbdits.'
		},
		{
			title: 'Tirania',
			type: 'action',
			cost: { power: 1 },
			effects: '{input kingdom-members} et donen una {card} o un {resource} de la seva el·lecció.'
		},
		{
			title: 'Reorganitzar el consell',
			type: 'action',
			cost: { power: 2 },
			effects: 'Assigna, reassigna o retira qualsevol número de {offices}.'
		},
		{
			title: "Sentenciar a l'exili",
			type: 'action',
			cost: { power: 3 },
			effects: '{exile} {input kingdom-members}'
		},
		{
			title: 'Sentenciar a mort',
			type: 'action',
			cost: { power: 4 },
			effects: '{execute} {input kingdom-members}'
		}
	]
} satisfies OfficeData;
