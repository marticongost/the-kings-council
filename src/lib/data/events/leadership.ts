import type { EventData } from '#lib/models/cards';
import { kingdomlessDiscardNotice } from '../reusable-definitions';

export default {
	title: { ca: 'Lideratge', en: 'Leadership' },
	notice: kingdomlessDiscardNotice,
	capabilities: [
		{
			type: 'reaction',
			trigger: 'turnStart',
			effects: {
				ca: `El {king} escull un {kingdom-stat}. A continuació, els jugadors seleccionen una quantitat de recursos {any} de la seva reserva i els revelen simultàniament. Si el total és igual o superior al valor de l'{kingdom-stat}, incrementar-lo en 1.`,
				en: `The {king} chooses a {kingdom-stat}. Then players select an amount of {any} resources from their reserve and reveal them simultaneously. If the total is equal to or greater than the value of the {kingdom-stat}, increase it by 1.`
			}
		}
	]
} satisfies EventData;
