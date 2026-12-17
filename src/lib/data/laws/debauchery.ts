import type { LawData } from '#lib/models/cards';

export default {
	title: { ca: 'Llei de la disbauxa', en: 'Law of Debauchery' },
	properties: ['privilege'],
	capabilities: [
		{
			type: 'constant',
			title: { ca: 'Privilegi', en: 'Privilege' },
			effects: {
				ca: '{augments} el Bufó del regne.',
				en: "{augments} the kingdom's Jester."
			}
		},
		{
			type: 'action',
			title: { ca: 'Caos i rauxa', en: 'Chaos and Revelry' },
			cost: { favour: 1 },
			effects: {
				ca: `Llançar 1d6.
				 1 → ±1 a un {kingdom-stat}.
				 2 → Els {kingdom-members} passen les seves {tactics} al següent jugador en sentit horari.
				 3-4 → Els {kingdom-members} descarten les seves {tactics} i en roben 3 de noves.
				 5-6 → Els {kingdom-members} guanyen {any 1}.`,
				en: `Roll 1d6.
				 1 → ±1 to a {kingdom-stat}.
				 2 → The {kingdom-members} pass their {tactics} to the next player clockwise.
				 3-4 → The {kingdom-members} discard their {tactics} and draw 3 new ones.
				 5-6 → The {kingdom-members} gain {any 1}.`
			}
		}
	]
} satisfies LawData;
