import type { CommonData } from '#lib/models/cards';

export default {
	title: 'Accions comunes',
	capabilities: [
		{
			type: 'action',
			title: 'Proposar llei',
			cost: { power: 1 },
			effects: 'Sotmetre una llei de la fila a {vote}.'
		},
		{
			type: 'action',
			title: 'Fundar un nou regne',
			cost: { power: '8' },
			effects:
				"Dividir el cost per dos per cada {player} que s'hi vulgui unir. Convertir-se en {king} i assignar {offices} als {kingdom-members}."
		},
		{
			type: 'action',
			title: 'Unir-se a un regne',
			effects:
				"Resoldre una {vote} entre els {kingdom-members} d'un {kingdom}; si té èxit, t'hi uneixes."
		}
	]
} satisfies CommonData;
