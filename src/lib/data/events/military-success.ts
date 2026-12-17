import type { EventData } from '#lib/models/cards';

export default {
	title: { ca: 'Èxits militars', en: 'Military Successes' },
	capabilities: [
		{
			type: 'reaction',
			trigger: 'whenRevealed',
			effects: {
				ca: 'Els jugadors seleccionen una quantitat de recursos {strength} de la seva reserva i els revelen simultàniament. Si el total és igual o superior a {might}, el regne guanya {might 1}.',
				en: 'Players select an amount of {strength} resources from their reserve and reveal them simultaneously. If the total is equal to or greater than {might}, the kingdom gains {might 1}.'
			}
		}
	]
} satisfies EventData;
