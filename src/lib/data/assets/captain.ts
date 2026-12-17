import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Capità de la guàrdia', en: 'Captain of the guard' },
	properties: ['retinue', 'military'],
	capabilities: [
		{
			title: { ca: 'Puny de ferro', en: 'Iron fist' },
			type: 'action',
			cost: { power: 1 },
			effects: { ca: 'Guanyar {strength 2}.', en: 'Gain {strength 2}.' }
		}
	]
} satisfies AssetData;
