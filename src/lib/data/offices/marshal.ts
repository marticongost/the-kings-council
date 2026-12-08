import type { OfficeData } from '#lib/models/cards';
import { getOfficeName } from '#lib/models/offices';

export default {
	title: getOfficeName('marshal'),
	capabilities: [
		{
			title: 'Guardià del regne',
			type: 'constant',
			effects: 'Reparteixes la {strength-label} produida pel regne.'
		},
		{
			title: 'Preparacions de guerra',
			type: 'action',
			cost: { strength: '3 + {kingdom-stat-friction}' },
			effects: 'El teu regne guanya {might 1}.'
		},
		{
			title: 'Conscripció',
			type: 'action',
			cost: { power: '1 + {kingdom-stat-friction}' },
			effects:
				'Moure {might} un espai en qualsevol direcció. Canviar {stability} un espai en la direcció oposada.'
		},
		{
			title: 'Hostilitats',
			type: 'action',
			cost: { strength: 1 },
			effects: '{duel} {strength} contra un {kingdom-member}. El perdedor és {executed}.'
		}
	]
} satisfies OfficeData;
