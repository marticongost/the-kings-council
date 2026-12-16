import type { EventData } from '#lib/models/cards';

export default {
	title: 'Generositat reial',
	capabilities: [
		{
			type: 'reaction',
			trigger: 'whenRevealed',
			effects:
				"El {king} revela tants {assets} de la reserva com {kingdom-members}, i en dona una a cada un. El {king} escull quina carta donar a cada {kingdom-member}, i s'assigna una de les cartes a si mateix."
		}
	]
} satisfies EventData;
