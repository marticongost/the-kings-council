import type { EventData } from '#lib/models/cards';

export default {
	title: 'Recollir el que has sembrat',
	capabilities: [
		{
			type: 'reaction',
			trigger: 'whenRevealed',
			effects:
				"Cada {kingdom-member} perd {prestige 1} per cada 3 punts d'{infamy} que tingui (arrodonint amunt)."
		}
	]
} satisfies EventData;
