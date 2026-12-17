import type { OfficeData } from '#lib/models/cards';

export default {
	title: { ca: 'Bisbe', en: 'Bishop' },
	capabilities: [
		{
			title: { ca: 'Pastor del regne', en: 'Shepherd of the Kingdom' },
			type: 'constant',
			effects: {
				ca: 'Reparteixes la {faith-label} produida pel regne.',
				en: 'You distribute the {faith-label} produced by the kingdom.'
			}
		},
		{
			title: { ca: 'Sermó', en: 'Sermon' },
			type: 'action',
			cost: { faith: '3 + {kingdom-stat-friction}' },
			effects: { ca: 'El teu regne guanya {grace 1}.', en: 'Your kingdom gains {grace 1}.' }
		},
		{
			title: { ca: 'Doctrina religiosa', en: 'Religious Doctrine' },
			type: 'action',
			cost: { power: '1 + {kingdom-stat-friction}' },
			effects: {
				ca: 'Moure {grace} un espai en qualsevol direcció. Canviar {stability} un espai en la direcció oposada.',
				en: 'Move {grace} one space in any direction. Change {stability} one space in the opposite direction.'
			}
		},
		{
			title: { ca: 'Excomulgar', en: 'Excommunicate' },
			type: 'action',
			cost: { faith: 1 },
			effects: {
				ca: '{duel} {faith} contra un {kingdom-member}. El perdedor és {exiled} del regne.',
				en: '{duel} {faith} against a {kingdom-member}. The loser is {exiled} from the kingdom.'
			}
		}
	]
} satisfies OfficeData;
