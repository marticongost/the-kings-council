import type { EventData } from '#lib/models/cards';

export default {
	title: { ca: 'Era daurada', en: 'Golden Age' },
	capabilities: [
		{
			type: 'reaction',
			trigger: 'turnStart',
			effects: {
				ca: 'Els jugadors seleccionen una quantitat de recursos {any} de la seva reserva i els revelen simultàniament. Si el total és igual o superior a {kingdom-members} × 2, +1 a tots els {kingdom-stats}.',
				en: 'Players select an amount of {any} resources from their reserve and reveal them simultaneously. If the total is equal to or greater than {kingdom-members} × 2, +1 to all {kingdom-stats}.'
			}
		}
	]
} satisfies EventData;
