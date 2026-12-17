import { type TacticData } from '#lib/models/cards';

export default {
	title: { ca: 'Argumentació', en: 'Argumentation' },
	copies: 2,
	discardBonus: { power: 1 },
	properties: [],
	capabilities: [
		{
			type: 'reaction',
			trigger: 'voting',
			effects: {
				ca: 'Si ets el {king}, pots vetar la {vote} en curs: la {vote} finalitza en fracàs i la llei proposada es descarta. Si no, guanya +2 vots.',
				en: 'If you are the {king}, you may veto the ongoing {vote}: the {vote} ends in failure and the proposed law is discarded. Otherwise, it gains +2 votes.'
			}
		}
	]
} satisfies TacticData;
