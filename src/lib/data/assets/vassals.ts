import type { AssetData } from '#lib/models/cards';
import { productionPerProperty } from '../reusable-definitions';

export default {
	title: { ca: 'Vasalls', en: 'Vassals' },
	properties: ['military'],
	capabilities: [
		productionPerProperty('military', 'strength'),
		{
			type: 'action',
			title: { ca: 'Senyor feudal', en: 'Feudal lord' },
			effects: {
				ca: 'Canviar fins a 3 {strength} per {power}.',
				en: 'Exchange up to 3 {strength} for {power}.'
			}
		}
	]
} satisfies AssetData;
