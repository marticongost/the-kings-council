import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: "Xarxa d'informants", en: 'Informant network' },
	properties: ['retinue', 'illicit'],
	hidden: true,
	capabilities: [
		{
			title: { ca: 'Obtenir informació', en: 'Gather information' },
			type: 'secret',
			cost: { gold: 1 },
			effects: { ca: 'Guanyar {intrigue 2}.', en: 'Gain {intrigue 2}.' }
		}
	]
} satisfies AssetData;
