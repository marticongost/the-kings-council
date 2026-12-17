import type { EventData } from '#lib/models/cards';

export default {
	title: { ca: 'Tractat de pau', en: 'Peace Treaty' },
	capabilities: [
		{
			type: 'reaction',
			trigger: 'whenRevealed',
			effects: {
				ca: 'Els jugadors seleccionen una quantitat de recursos {power} de la seva reserva i els revelen simultàniament. Si el total és igual o superior a {stability}, el regne guanya {stability 1}.',
				en: 'Players select an amount of {power} resources from their reserve and reveal them simultaneously. If the total is equal to or greater than {stability}, the kingdom gains {stability 1}.'
			}
		}
	]
} satisfies EventData;
