import type { AssetData } from '#lib/models/cards';
import { productionPerProperty } from '../reusable-definitions';

export default {
	title: { ca: 'Port', en: 'Port' },
	properties: ['land', 'maritime'],
	capabilities: [
		productionPerProperty('maritime', 'gold'),
		{
			type: 'action',
			title: { ca: 'Interessos mercantils', en: 'Commercial interests' },
			effects: {
				ca: 'Canviar fins a 3 {gold} per {power}.',
				en: 'Exchange up to 3 {gold} for {power}.'
			}
		}
	]
} satisfies AssetData;
