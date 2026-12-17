import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Poble', en: 'Village' },
	properties: ['land'],
	capabilities: [
		{
			type: 'reaction',
			trigger: 'turnStart',
			effects: { ca: 'Guanyar {any 1}.', en: 'Gain {any 1}.' }
		}
	]
} satisfies AssetData;
