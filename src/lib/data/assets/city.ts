import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Ciutat', en: 'City' },
	properties: ['land'],
	capabilities: [
		{
			type: 'reaction',
			trigger: 'turnStart',
			effects: { ca: 'Guanyar {any 2}.', en: 'Gain {any 2}.' }
		}
	]
} satisfies AssetData;
