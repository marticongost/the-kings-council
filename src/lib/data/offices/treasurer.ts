import type { OfficeData } from '#lib/models/cards';

export default {
	title: { ca: 'Tresorer', en: 'Treasurer' },
	capabilities: [
		{
			title: { ca: 'Comptable del regne', en: 'Accountant of the Kingdom' },
			type: 'constant',
			effects: {
				ca: 'Reparteixes els {gold-label} produits pel regne.',
				en: 'You distribute the {gold-label} produced by the kingdom.'
			}
		},
		{
			title: { ca: 'Augmentar els ingressos', en: 'Increase Revenue' },
			type: 'action',
			cost: { gold: '3 + {kingdom-stat-friction}' },
			effects: { ca: 'El teu regne guanya {wealth 1}.', en: 'Your kingdom gains {wealth 1}.' }
		},
		{
			title: { ca: 'Fixar impostos', en: 'Set Taxes' },
			type: 'action',
			cost: { power: '1 + {kingdom-stat-friction}' },
			effects: {
				ca: 'Moure {wealth} un espai en qualsevol direcció. Canviar {stability} un espai en la direcció oposada.',
				en: 'Move {wealth} one space in any direction. Change {stability} one space in the opposite direction.'
			}
		},
		{
			title: { ca: 'Inversió', en: 'Investment' },
			type: 'action',
			cost: { power: 1 },
			effects: {
				ca: 'Descartar els {assets} de la segona fila, robar-ne de nous.',
				en: 'Discard the {assets} from the second row, draw new ones.'
			}
		}
	]
} satisfies OfficeData;
