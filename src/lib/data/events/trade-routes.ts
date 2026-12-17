import type { EventData } from '#lib/models/cards';

export default {
	title: { ca: 'Rutes comercials', en: 'Trade Routes' },
	capabilities: [
		{
			type: 'reaction',
			trigger: 'turnStart',
			effects: {
				ca: `Revelar un {asset} {object} per cada {kingdom-member}. Els jugadors escullen una quantitat de {any} en secret, i la revelen simultàniament. Cada jugador es queda una de les cartes, en ordre decreixent de la seva aposta. El {king} decideix l'ordre entre els jugadors que hagin empatat; si no hi ha rei, decidir-ho a sort.`,
				en: `Reveal one {asset} {object} for each {kingdom-member}. Players choose an amount of {any} in secret, then reveal it simultaneously. Each player keeps one of the cards, in decreasing order of their bid. The {king} decides the order among tied players; if there is no king, decide it at random.`
			}
		}
	]
} satisfies EventData;
