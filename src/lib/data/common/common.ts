import type { CommonData } from '#lib/models/cards';

export default {
	title: { ca: 'Accions comunes', en: 'Common actions' },
	capabilities: [
		{
			type: 'action',
			title: { ca: 'Proposar llei', en: 'Propose a law' },
			cost: { power: 1 },
			effects: {
				ca: 'Sotmetre una llei de la {laws-row} a {vote}.',
				en: 'Submit a law from the {laws-row} to a {vote}.'
			}
		},
		{
			type: 'action',
			title: { ca: 'Fundar un nou regne', en: 'Found a new kingdom' },
			cost: { power: '8' },
			effects: {
				ca: "Dividir el cost per dos per cada {player} que s'hi vulgui unir. Convertir-se en {king} i assignar {offices} als {kingdom-members}.",
				en: 'Divide the cost by two for each {player} who wants to join. Become the {king} and assign {offices} to the {kingdom-members}.'
			}
		},
		{
			type: 'action',
			title: { ca: 'Unir-se a un regne', en: 'Join a kingdom' },
			effects: {
				ca: "Resoldre una {vote} entre els {kingdom-members} d'un {kingdom}; si té èxit, t'hi uneixes.",
				en: 'Resolve a {vote} among the {kingdom-members} of a {kingdom}; if successful, you join it.'
			}
		}
	]
} satisfies CommonData;
