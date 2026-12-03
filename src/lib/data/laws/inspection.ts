import type { LawData } from '#lib/models/cards';

export default {
	title: "Llei d'inspecció",
	properties: ['privilege'],
	capabilities: [
		{
			type: 'constant',
			title: 'Privilegi',
			effects: '{augments} el {spy-master} del regne.'
		},
		{
			type: 'action',
			title: 'Inspeccionar',
			cost: { favour: 1 },
			effects:
				"El director de joc et revela en secret els {assets} {hidden} o un dels {objectives} d'un {kingdom-member}."
		}
	]
} satisfies LawData;
