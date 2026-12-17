import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Anell familiar', en: 'Family ring' },
	properties: ['object', 'luxury'],
	capabilities: [
		{
			type: 'reaction',
			trigger: 'playerDiscards',
			effects: { ca: 'Guanyar {power 1}.', en: 'Gain {power 1}.' }
		}
	]
} satisfies AssetData;
