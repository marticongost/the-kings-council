import type { EventData } from '#lib/models/cards';

export default {
	title: { ca: 'Generositat reial', en: 'Royal Generosity' },
	capabilities: [
		{
			type: 'reaction',
			trigger: 'whenRevealed',
			effects: {
				ca: "El {king} revela tants {assets} de la reserva com {kingdom-members}, i en dona una a cada un. El {king} escull quina carta donar a cada {kingdom-member}, i s'assigna una de les cartes a si mateix.",
				en: 'The {king} reveals as many {assets} from the reserve as {kingdom-members}, and gives one to each. The {king} chooses which card to give to each {kingdom-member}, and assigns one of the cards to himself.'
			}
		}
	]
} satisfies EventData;
