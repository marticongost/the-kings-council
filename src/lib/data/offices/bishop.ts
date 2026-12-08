import type { OfficeData } from '#lib/models/cards';
import { getOfficeName } from '#lib/models/offices';

export default {
	title: getOfficeName('bishop'),
	capabilities: [
		{
			title: 'Pastor del regne',
			type: 'constant',
			effects: 'Reparteixes la {faith-label} produida pel regne.'
		},
		{
			title: 'Sermó',
			type: 'action',
			cost: { faith: '3 + {kingdom-stat-friction}' },
			effects: 'El teu regne guanya {grace 1}.'
		},
		{
			title: 'Doctrina religiosa',
			type: 'action',
			cost: { power: '1 + {kingdom-stat-friction}' },
			effects:
				'Moure {grace} un espai en qualsevol direcció. Canviar {stability} un espai en la direcció oposada.'
		},
		{
			title: 'Excomulgar',
			type: 'action',
			cost: { faith: 1 },
			effects: '{duel} {faith} contra un {kingdom-member}. El perdedor és {exiled} del regne.'
		}
	]
} satisfies OfficeData;
