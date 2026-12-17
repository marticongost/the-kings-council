import type { AssetData } from '#lib/models/cards';
import { productionPerProperty } from '../reusable-definitions';

export default {
	title: { ca: 'Catedral', en: 'Cathedral' },
	properties: ['land', 'holy'],
	capabilities: [
		productionPerProperty('holy', 'faith'),
		{
			type: 'action',
			title: { ca: 'Delme', en: 'Tithe' },
			effects: {
				ca: 'Canviar fins a 3 {faith} per {gold}.',
				en: 'Exchange up to 3 {faith} for {gold}.'
			}
		}
	]
} satisfies AssetData;
