import type { EventData } from '#lib/models/cards';

export default {
	title: { ca: 'Recollir el que has sembrat', en: 'Reap What You Sow' },
	capabilities: [
		{
			type: 'reaction',
			trigger: 'whenRevealed',
			effects: {
				ca: "Cada {kingdom-member} perd {prestige 1} per {third-rounding-up} d'{infamy} que tingui.",
				en: 'Each {kingdom-member} loses {prestige 1} for every {third-rounding-up} of {infamy} they have.'
			}
		}
	]
} satisfies EventData;
