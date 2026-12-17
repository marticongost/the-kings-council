import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Atles marítim', en: 'Maritime atlas' },
	properties: ['object', 'knowledge', 'maritime'],
	capabilities: [
		{
			title: { ca: 'Expedició cartogràfica', en: 'Cartographic expedition' },
			type: 'action',
			cost: { gold: 2, strength: 2 },
			effects: { ca: 'Guanyar {prestige 1}.', en: 'Gain {prestige 1}.' }
		}
	]
} satisfies AssetData;
