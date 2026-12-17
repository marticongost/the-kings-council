import { type TacticData } from '#lib/models/cards';

export default {
	title: { ca: 'Ajuda', en: 'Aid' },
	copies: 2,
	discardBonus: { intrigue: 1 },
	capabilities: [
		{
			type: 'reaction',
			trigger: 'afterDuelDeclared',
			effects: {
				ca: 'Si ets el {king}, pots pagar {power 1} per cancel·lar el duel. Si no, els demés {players} poden donar-te qualsevol quantitat dels seus recursos.',
				en: 'If you are the {king}, you may pay {power 1} to cancel the duel. Otherwise, the other {players} may give you any amount of their resources.'
			}
		}
	]
} satisfies TacticData;
