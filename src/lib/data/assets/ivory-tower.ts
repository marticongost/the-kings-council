import type { AssetData } from '#lib/models/cards';
import { productionPerProperty } from '../reusable-definitions';

export default {
	title: { ca: "Torre d'ivori", en: 'Ivory tower' },
	properties: ['land', 'magic'],
	hidden: true,
	capabilities: [
		productionPerProperty('magic', 'any'),
		{
			type: 'reaction',
			trigger: 'turnStart',
			effects: { ca: 'Guanyar {power 1}.', en: 'Gain {power 1}.' }
		}
	]
} satisfies AssetData;
