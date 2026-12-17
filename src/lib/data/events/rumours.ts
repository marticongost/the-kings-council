import type { EventData } from '#lib/models/cards';

export default {
	title: { ca: 'Rumors', en: 'Rumours' },
	capabilities: [
		{
			type: 'reaction',
			trigger: 'whenRevealed',
			effects: {
				ca: 'Els {kingdom-members} revelen i descarten simultàniament un nombre de recursos {intrigue}. Cada {kingdom-member} calcula la diferència entre la seva {infamy} i la seva aposta, i perd tant {prestige} com aquesta diferència (mínim 0, màxim 3).',
				en: 'The {kingdom-members} simultaneously reveal and discard an amount of {intrigue} resources. Each {kingdom-member} calculates the difference between their {infamy} and their bid, and loses as much {prestige} as this difference (minimum 0, maximum 3).'
			}
		}
	]
} satisfies EventData;
