import type { EventData } from '#lib/models/cards';

export default {
	title: { ca: 'Collita abundant', en: 'Plentiful Harvest' },
	capabilities: [
		{
			type: 'reaction',
			trigger: 'whenRevealed',
			effects: {
				ca: 'Els jugadors seleccionen una quantitat de recursos {gold} de la seva reserva i els revelen simultàniament. Si el total és igual o superior a {wealth}, el regne guanya {wealth 1}.',
				en: 'Players select an amount of {gold} resources from their reserve and reveal them simultaneously. If the total is equal to or greater than {wealth}, the kingdom gains {wealth 1}.'
			}
		}
	]
} satisfies EventData;
