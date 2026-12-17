import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Explorador', en: 'Explorer' },
	properties: ['retinue', 'maritime', 'knowledge'],
	hidden: false,
	capabilities: [
		{
			title: { ca: 'Hic sunt dracones', en: 'Hic sunt dracones' },
			type: 'action',
			cost: { power: 1, gold: 1 },
			effects: {
				ca: "Roba de la pila d'{assets} {visible} fins que trobis una carta amb la propietat {land}; afegeix-la al teu domini.",
				en: 'Draw from the {assets} {visible} deck until you draw a card with the {land} property; add it to your domain.'
			}
		}
	]
} satisfies AssetData;
