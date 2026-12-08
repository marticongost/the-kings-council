import type { OfficeData } from '#lib/models/cards';
import { getOfficeName } from '#lib/models/offices';

export default {
	title: getOfficeName('treasurer'),
	capabilities: [
		{
			title: 'Comptable del regne',
			type: 'constant',
			effects: 'Reparteixes els {gold-label} produits pel regne.'
		},
		{
			title: 'Augmentar els ingressos',
			type: 'action',
			cost: { gold: '3 + {kingdom-stat-friction}' },
			effects: 'El teu regne guanya {wealth 1}.'
		},
		{
			title: 'Fixar impostos',
			type: 'action',
			cost: { power: '1 + {kingdom-stat-friction}' },
			effects:
				'Moure {wealth} un espai en qualsevol direcció. Canviar {stability} un espai en la direcció oposada.'
		},
		{
			title: 'Inversió',
			type: 'action',
			cost: { power: 1 },
			effects: 'Descartar els {assets} de la segona fila, robar-ne de nous.'
		}
	]
} satisfies OfficeData;
