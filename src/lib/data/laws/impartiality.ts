import type { LawData } from '#lib/models/cards';

export default {
	title: { ca: "Llei d'imparcialitat", en: 'Law of Impartiality' },
	capabilities: [
		{
			title: { ca: 'Imparcialitat', en: 'Impartiality' },
			type: 'constant',
			effects: {
				ca: 'Si està en vigor, quan el {king} reparteixi el seu {favour} entre els demés jugadors ha de fer-ho de la forma més equitativa possible.',
				en: 'While in effect, when the {king} distributes their {favour} among the other players, they must do so as fairly as possible.'
			}
		}
	]
} satisfies LawData;
