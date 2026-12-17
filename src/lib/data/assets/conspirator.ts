import type { AssetData } from '#lib/models/cards';
import { productionPerProperty } from '../reusable-definitions';

export default {
	title: { ca: 'Conspirador', en: 'Conspirator' },
	properties: ['retinue', 'illicit'],
	hidden: true,
	capabilities: [
		productionPerProperty('illicit', 'intrigue'),
		{
			type: 'secret',
			title: { ca: 'Xarxa criminal', en: 'Criminal network' },
			effects: {
				ca: 'Canviar fins a 3 {intrigue} per {power}.',
				en: 'Exchange up to 3 {intrigue} for {power}.'
			}
		}
	]
} satisfies AssetData;
