import type { EventData } from '#lib/models/cards';

export default {
	title: { ca: 'Benedicció divina', en: 'Divine Blessing' },
	capabilities: [
		{
			type: 'reaction',
			trigger: 'whenRevealed',
			effects: {
				ca: 'Els jugadors seleccionen una quantitat de recursos {faith} de la seva reserva i els revelen simultàniament. Si el total és igual o superior a {grace}, el regne guanya {grace 1}.',
				en: 'Players select an amount of {faith} resources from their reserve and reveal them simultaneously. If the total is equal to or greater than {grace}, the kingdom gains {grace 1}.'
			}
		}
	]
} satisfies EventData;
