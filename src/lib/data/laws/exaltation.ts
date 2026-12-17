import type { LawData } from '#lib/models/cards';

export default {
	title: { ca: "Llei d'exaltació", en: 'Law of Exaltation' },
	capabilities: [
		{
			type: 'reaction',
			trigger: 'spendingFavour',
			effects: {
				ca: "Si està en vigor, si el jugador que està gastant {favour} té més {prestige} que el {king}, el {king} guanya {prestige 1}. Límit d'un cop per torn.",
				en: 'While in effect, if the player spending {favour} has more {prestige} than the {king}, the {king} gains {prestige 1}. Limit of once per turn.'
			}
		}
	]
} satisfies LawData;
