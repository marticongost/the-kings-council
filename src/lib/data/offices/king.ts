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
			effects:
				'1+ {kingdom-members} que escullis et donen una {card} o un {resource} de la seva el·lecció.'
		},
		{
			title: 'Reorganitzar el consell',
			type: 'action',
			cost: { power: 2 },
			effects:
				'Assigna, reassigna o retira 1+ {offices} dels {kingdom-members} (incloent-te a tu mateix, però no el càrrec de {king}), respectant el límit de dos càrrecs.'
		},
		{
			title: 'Sentenciar',
			type: 'action',
			effects:
				'Resoldre un {duel} {power} contra 1+ {kingdom-members}. Cada {kingdom-members} que hagi apostat menys que el {king} és {exiled} o {executed}. El {king} perd {prestige 1} per cada jugador que hagi apostat més {power} que ell.'
		}
	]
} satisfies OfficeData;
