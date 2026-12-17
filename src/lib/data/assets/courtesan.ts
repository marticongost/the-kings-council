import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Cortesana', en: 'Courtesan' },
	properties: ['retinue'],
	capabilities: [
		{
			title: { ca: 'Seducció', en: 'Seduction' },
			type: 'action',
			cost: { power: 1 },
			effects: { ca: 'Guanyar {intrigue 2}.', en: 'Gain {intrigue 2}.' }
		}
	]
} satisfies AssetData;
