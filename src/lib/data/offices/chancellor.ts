import type { OfficeData } from '#lib/models/cards';

export default {
	title: { ca: 'Canceller', en: 'Chancellor' },
	capabilities: [
		{
			title: { ca: 'Administrador del regne', en: 'Administrator' },
			type: 'constant',
			effects: {
				ca: 'Reparteixes el {power-label} produit pel regne.',
				en: "You distribute the kingdom's {power-label}."
			}
		},
		{
			title: { ca: 'Governar', en: 'Govern' },
			type: 'action',
			cost: { power: '3 + {kingdom-stat-friction}' },
			effects: { ca: 'El teu regne guanya {stability 1}.', en: 'Your kingdom gains {stability 1}.' }
		},
		{
			title: { ca: 'Prioritzar', en: 'Prioritise' },
			type: 'action',
			cost: { power: '1 + {kingdom-stat-friction}' },
			effects: {
				ca: 'Moure {stability} un espai en qualsevol direcció. Canviar un altre {kingdom-stat} un espai en la direcció oposada.',
				en: 'Move {stability} one space any way; move another {kingdom-stat} one space the opposite way.'
			}
		},
		{
			title: { ca: 'Maniobres polítiques', en: 'Manoeuvres' },
			type: 'action',
			cost: { power: 1 },
			effects: {
				ca: 'Escull: a) Robar i afegir una {law} a la fila, descartar una carta de la fila b) Repetir la {vote} per una {law} en vigor, i descartar-la si fracassa.',
				en: 'Choose: a) add a drawn {law} to the row, discard a row card; b) repeat the {vote} for an active {law}, discard it on failure.'
			}
		}
	]
} satisfies OfficeData;
