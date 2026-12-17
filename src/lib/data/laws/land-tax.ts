import type { LawData } from '#lib/models/cards';

export default {
	title: { ca: "Llei d'impost a la propietat", en: 'Law of Property Tax' },
	capabilities: [
		{
			type: 'reaction',
			trigger: 'turnStart',
			effects: {
				ca: 'Si està en vigor, cada {players} del regne (excloent el {treasurer} i el {king}) que tingui 2+ {land} {visible} ha de pagar {gold 1} al {treasurer}.',
				en: 'While in effect, each {players} of the kingdom (excluding the {treasurer} and the {king}) who has 2+ {land} {visible} must pay {gold 1} to the {treasurer}.'
			}
		}
	]
} satisfies LawData;
