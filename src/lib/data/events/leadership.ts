import type { EventData } from '#lib/models/cards';
import { kingdomlessDiscardNotice } from '../reusable-definitions';

export default {
	title: 'Lideratge',
	notice: kingdomlessDiscardNotice,
	capabilities: [
		{
			type: 'reaction',
			trigger: 'turnStart',
			effects: `El {king} escull un {kingdom-stat}. A continuació, els jugadors seleccionen una quantitat de recursos {any} de la seva reserva i els revelen simultàniament. Si el total és igual o superior al valor de l'{kingdom-stat}, incrementar-lo en 1.`
		}
	]
} satisfies EventData;
