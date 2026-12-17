import { type TacticData } from '#lib/models/cards';

export default {
	title: { ca: 'Doblar els esforços', en: 'Redouble efforts' },
	copies: 2,
	discardBonus: { power: 1 },
	capabilities: [
		{
			type: 'action',
			cost: { power: 1 },
			effects: {
				ca: "Escull una {action} d'una {tactic} de la teva ma. Paga el seu cost, i executa els seus efectes dues vegades. Descarta la carta.",
				en: 'Choose an {action} from a {tactic} in your hand. Pay its cost and execute its effects twice. Discard the card.'
			}
		}
	]
} satisfies TacticData;
