import type { EventData } from '#lib/models/cards';
import { kingdomlessDiscardNotice } from '../reusable-definitions';

export default {
	title: 'Joglar insolent',
	notice: kingdomlessDiscardNotice,
	capabilities: [
		{
			type: 'reaction',
			trigger: 'whenRevealed',
			effects:
				'El {king} escull entre perdre {prestige 1} i guanyar {stability 1}, o (si no pot, o no vol) guanyar {prestige 1} i causar {stability -1} al regne.'
		}
	]
} satisfies EventData;
