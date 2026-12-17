import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Comptable', en: 'Accountant' },
	properties: ['retinue'],
	capabilities: [
		{
			title: { ca: 'Comptabilitat creativa', en: 'Creative accounting' },
			type: 'action',
			cost: { power: 1 },
			effects: { ca: 'Guanyar {gold 2}.', en: 'Gain {gold 2}.' }
		}
	]
} satisfies AssetData;
