import type { LawData } from '#lib/models/cards';

export default {
	title: { ca: 'Llei de persecució al crim', en: 'Law of Crime Persecution' },
	capabilities: [
		{
			type: 'reaction',
			trigger: 'turnEnd',
			effects: {
				ca: 'Si està en vigor, cada jugador revela 2 cartes aleatòries. Si 1+ de les cartes revelades o dels seus {assets} {visible} tenen el tret {illicit}, {execute} el propietari.',
				en: 'While in effect, each player reveals 2 random cards. If 1+ of the revealed cards or their {assets} {visible} have the trait {illicit}, {execute} the owner.'
			}
		}
	]
} satisfies LawData;
