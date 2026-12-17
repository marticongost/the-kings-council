import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Ordre militant', en: 'Militant order' },
	properties: ['holy', 'military'],
	capabilities: [
		{
			title: { ca: 'Deus vult!', en: 'Deus vult!' },
			type: 'action',
			cost: { faith: 1 },
			effects: { ca: 'Guanya {strength 2}.', en: 'Gain {strength 2}.' }
		}
	]
} satisfies AssetData;
