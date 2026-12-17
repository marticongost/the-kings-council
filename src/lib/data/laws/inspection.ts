import type { LawData } from '#lib/models/cards';

export default {
	title: { ca: "Llei d'inspecció", en: 'Law of Inspection' },
	properties: ['privilege'],
	capabilities: [
		{
			type: 'constant',
			title: { ca: 'Privilegi', en: 'Privilege' },
			effects: {
				ca: '{augments} el {spy} del regne.',
				en: "{augments} the kingdom's {spy}."
			}
		},
		{
			type: 'action',
			title: { ca: 'Inspeccionar', en: 'Inspect' },
			cost: { favour: 1 },
			effects: {
				ca: "El director de joc et revela en secret els {assets} {hidden} o un dels {objectives} d'un {kingdom-member}.",
				en: 'The game director secretly reveals to you the {assets} {hidden} or one of the {objectives} of a {kingdom-member}.'
			}
		}
	]
} satisfies LawData;
