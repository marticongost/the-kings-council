import type { EventData } from '#lib/models/cards';
import { kingdomlessDiscardNotice } from '../reusable-definitions';

export default {
	title: 'Imposició reial',
	notice: kingdomlessDiscardNotice,
	capabilities: [
		{
			type: 'reaction',
			trigger: 'whenRevealed',
			effects:
				'El {king} escull una de les lleis de la {laws-pool} i la posa en joc (sense {vote}). Robar una nova {law} i afegir-la a la {laws-pool}.'
		}
	]
} satisfies EventData;
