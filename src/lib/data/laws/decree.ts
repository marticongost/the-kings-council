import type { LawData } from '#lib/models/cards';

export default {
	title: { ca: 'Llei de decrets', en: 'Law of Decrees' },
	properties: ['privilege'],
	capabilities: [
		{
			type: 'constant',
			title: { ca: 'Privilegi', en: 'Privilege' },
			effects: {
				ca: '{augments} el {chancellor} del regne.',
				en: "{augments} the kingdom's {chancellor}."
			}
		},
		{
			type: 'action',
			title: { ca: 'Decretar', en: 'Issue a Decree' },
			cost: { favour: 1 },
			effects: {
				ca: 'Buscar una llei a la pila i posar-la a votació.',
				en: 'Search for a law in the pile and put it to a vote.'
			}
		}
	]
} satisfies LawData;
