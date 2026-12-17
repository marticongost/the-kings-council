import type { EventData } from '#lib/models/cards';
import { kingdomlessDiscardNotice } from '../reusable-definitions';

export default {
	title: { ca: 'Imposició reial', en: "King's Imposition" },
	notice: kingdomlessDiscardNotice,
	capabilities: [
		{
			type: 'reaction',
			trigger: 'whenRevealed',
			effects: {
				ca: 'El {king} escull una de les lleis de la {laws-pool} i la posa en joc (sense {vote}). Robar una nova {law} i afegir-la a la {laws-pool}.',
				en: 'The {king} chooses one of the laws from the {laws-pool} and puts it into play (without {vote}). Draw a new {law} and add it to the {laws-pool}.'
			}
		}
	]
} satisfies EventData;
