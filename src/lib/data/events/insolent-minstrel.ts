import type { EventData } from '#lib/models/cards';
import { kingdomlessDiscardNotice } from '../reusable-definitions';

export default {
	title: { ca: 'Joglar insolent', en: 'Insolent Minstrel' },
	notice: kingdomlessDiscardNotice,
	capabilities: [
		{
			type: 'reaction',
			trigger: 'whenRevealed',
			effects: {
				ca: 'El {king} escull entre perdre {prestige 1} i guanyar {stability 1}, o (si no pot, o no vol) guanyar {prestige 1} i causar {stability -1} al regne.',
				en: 'The {king} chooses between losing {prestige 1} and gaining {stability 1}, or (if unable, or unwilling) gaining {prestige 1} and causing {stability -1} to the kingdom.'
			}
		}
	]
} satisfies EventData;
