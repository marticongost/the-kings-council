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
				ca: 'El {king} escull una de les lleis de la {laws-row} i la posa en joc (sense {vote}).',
				en: 'The {king} chooses one of the laws from the {laws-row} and puts it into play (without {vote}).'
			}
		}
	]
} satisfies EventData;
