import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Flota', en: 'Fleet' },
	properties: ['military', 'maritime'],
	hidden: false,
	capabilities: [
		{
			type: 'reaction',
			trigger: 'turnStart',
			effects: { ca: 'Guanya {strength 1} i {gold 1}.', en: 'Gain {strength 1} and {gold 1}.' }
		}
	]
} satisfies AssetData;
