import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Església', en: 'Church' },
	properties: ['object', 'holy'],
	capabilities: [
		{
			type: 'reaction',
			trigger: 'turnStart',
			effects: { ca: 'Guanyar {faith 1}.', en: 'Gain {faith 1}.' }
		},
		{
			title: { ca: 'Pregària', en: 'Prayer' },
			type: 'action',
			cost: { faith: 2 },
			effects: {
				ca: "Mira en secret les dues següents cartes de destí. Torna una de les cartes a dalt de la pila, descarta l'altra i afegeix una carta aleatòria de la reserva del mateix tipus que la carta descartada al fons de la pila.",
				en: 'Secretly look at the next two fate cards. Return one of the cards to the top of the deck, discard the other, and add a random card from the reserve of the same type as the discarded card to the bottom of the deck.'
			}
		}
	]
} satisfies AssetData;
