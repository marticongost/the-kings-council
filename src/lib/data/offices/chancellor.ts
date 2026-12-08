import type { OfficeData } from '#lib/models/cards';
import { getOfficeName } from '#lib/models/offices';

export default {
	title: getOfficeName('chancellor'),
	capabilities: [
		{
			title: 'Administrador del regne',
			type: 'constant',
			effects: 'Reparteixes el {power-label} produit pel regne.'
		},
		{
			title: 'Governar',
			type: 'action',
			cost: { power: '3 + {kingdom-stat-friction}' },
			effects: 'El teu regne guanya {stability 1}.'
		},
		{
			title: 'Prioritzar',
			type: 'action',
			cost: { power: '1 + {kingdom-stat-friction}' },
			effects:
				'Moure {stability} un espai en qualsevol direcció. Canviar un altre {kingdom-stat} un espai en la direcció oposada.'
		},
		{
			title: 'Maniobres polítiques',
			type: 'action',
			cost: { power: 1 },
			effects:
				'Escull: a) Robar una {law} i juntar-la amb les cartes a la fila; descartar una de les cartes de la fila b) Repetir la votació per una {law} en vigor, i descartar-la si fracassa.'
		}
	]
} satisfies OfficeData;
