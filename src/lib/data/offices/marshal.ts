import type { OfficeData } from '#lib/models/cards';

export default {
	title: { ca: 'Comandant', en: 'Marshal' },
	capabilities: [
		{
			title: { ca: 'Guardià del regne', en: 'Guardian of the Kingdom' },
			type: 'constant',
			effects: {
				ca: 'Reparteixes la {strength-label} produida pel regne.',
				en: 'You distribute the {strength-label} produced by the kingdom.'
			}
		},
		{
			title: { ca: 'Preparacions de guerra', en: 'War Preparations' },
			type: 'action',
			cost: { strength: '3 + {kingdom-stat-friction}' },
			effects: { ca: 'El teu regne guanya {might 1}.', en: 'Your kingdom gains {might 1}.' }
		},
		{
			title: { ca: 'Conscripció', en: 'Conscription' },
			type: 'action',
			cost: { power: '1 + {kingdom-stat-friction}' },
			effects: {
				ca: 'Moure {might} un espai en qualsevol direcció. Canviar {stability} un espai en la direcció oposada.',
				en: 'Move {might} one space in any direction. Change {stability} one space in the opposite direction.'
			}
		},
		{
			title: { ca: 'Hostilitats', en: 'Hostilities' },
			type: 'action',
			cost: { strength: 1 },
			effects: {
				ca: '{duel} {strength} contra un {kingdom-member}. El perdedor és {executed}.',
				en: '{duel} {strength} against a {kingdom-member}. The loser is {executed}.'
			}
		}
	]
} satisfies OfficeData;
