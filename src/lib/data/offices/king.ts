import type { OfficeData } from '#lib/models/cards';

export default {
	title: { ca: 'Rei', en: 'King' },
	capabilities: [
		{
			type: 'reaction',
			trigger: 'turnStart',
			effects: {
				ca: 'Reparteix {favour} igual a {kingdom-members} - 2 entre els teus súbdits.',
				en: 'Distribute {favour} equal to {kingdom-members} - 2 among your subjects.'
			}
		},
		{
			title: { ca: 'Tirania', en: 'Tyranny' },
			type: 'action',
			cost: { power: 1 },
			effects: {
				ca: '1+ {kingdom-members} que escullis et donen una {card} o un {resource} de la seva el·lecció.',
				en: '1+ {kingdom-members} of your choice give you a {card} or a {resource} of their choice.'
			}
		},
		{
			title: { ca: 'Reorganitzar el consell', en: 'Reorganise the Council' },
			type: 'action',
			cost: { power: 2 },
			effects: {
				ca: 'Assigna, reassigna o retira 1+ {offices} dels {kingdom-members} (incloent-te a tu mateix, però no el càrrec de {king}).',
				en: 'Assign, reassign or remove 1+ {offices} from the {kingdom-members} (including yourself, but not the {king} office).'
			}
		},
		{
			title: { ca: 'Sentenciar', en: 'Sentence' },
			type: 'action',
			effects: {
				ca: '{duel} {power} contra 1+ {kingdom-members}. Cada rival amb una aposta < que el {king} és {exiled} o {executed}. El {king} perd {prestige 1} per cada rival amb una aposta ≥ a la seva.',
				en: "{duel} {power} against 1+ {kingdom-members}. Each rival with a bid < the {king}'s is {exiled} or {executed}. The {king} loses {prestige 1} for each rival with a bid ≥ theirs."
			}
		}
	]
} satisfies OfficeData;
