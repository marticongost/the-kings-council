import type { AssetData } from '#lib/models/cards';
import { productionPerProperty } from '../reusable-definitions';

export default {
	title: { ca: 'Universitat', en: 'University' },
	properties: ['land', 'knowledge'],
	capabilities: [
		productionPerProperty('knowledge', 'power'),
		{
			type: 'action',
			title: { ca: 'Idees revolucionàries', en: 'Revolutionary ideas' },
			effects: {
				ca: 'Canviar fins a 3 {power} per {tactics}.',
				en: 'Exchange up to 3 {power} for {tactics}.'
			}
		}
	]
} satisfies AssetData;
