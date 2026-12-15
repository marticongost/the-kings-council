import type { EventData } from '#lib/models/cards';

export default {
	title: 'Rumors',
	capabilities: [
		{
			type: 'reaction',
			trigger: 'whenRevealed',
			effects:
				'Els {kingdom-members} revelen i descarten simultàniament un nombre de recursos {intrigue}. Cada {kingdom-member} calcula la diferència entre la seva {infamy} i la seva aposta, i perd tant {prestige} com aquesta diferència (mínim 0, màxim 3).'
		}
	]
} satisfies EventData;
