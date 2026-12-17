import type { LawData } from '#lib/models/cards';

export default {
	title: { ca: 'Llei de persecució a la bruixeria', en: 'Law of Witchcraft Persecution' },
	capabilities: [
		{
			type: 'reaction',
			trigger: 'turnEnd',
			effects: {
				ca: 'Si està en vigor, cada jugador revela 2 cartes aleatòries. Si 1+ de les cartes revelades o dels seus {assets} {visible} tenen el tret {magic}, {execute} el propietari.',
				en: 'While in effect, each player reveals 2 random cards. If 1+ of the revealed cards or their {assets} {visible} have the trait {magic}, {execute} the owner.'
			}
		}
	]
} satisfies LawData;
