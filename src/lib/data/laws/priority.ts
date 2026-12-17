import type { LawData } from '#lib/models/cards';

export default {
	title: { ca: 'Llei de prioritat', en: 'Law of Priority' },
	capabilities: [
		{
			type: 'reaction',
			trigger: 'lawSuggested',
			effects: {
				ca: 'Escollir un {kingdom-stat}: {perm-input text}.',
				en: 'Choose a {kingdom-stat}: {perm-input text}.'
			}
		},
		{
			title: { ca: 'A qualsevol cost', en: 'At Any Cost' },
			type: 'constant',
			effects: {
				ca: "Si està en vigor, sempre que l'indicador escollit anés a canviar de valor, el {king} distribueix el canvi entre altres indicadors de la seva elecció. Ha de prioritzar indicadors que puguin canviar. Si no hi ha {king}, s'aplica el canvi original.",
				en: 'While in effect, whenever the chosen indicator is about to change value, the {king} distributes the change among other indicators of their choice. They must prioritize indicators that can change. If there is no {king}, the original change applies.'
			}
		}
	]
} satisfies LawData;
