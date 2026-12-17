import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Alquimista', en: 'Alchemist' },
	properties: ['magic', 'retinue', 'knowledge'],
	hidden: true,
	capabilities: [
		{
			title: { ca: 'Pedra filosofal', en: "Philosopher's stone" },
			type: 'secret',
			effects: {
				ca: '{discard} un {asset}. Guanyar {gold 3}.',
				en: '{discard} an {asset}. Gain {gold 3}.'
			}
		},
		{
			title: { ca: 'Transmutació', en: 'Transmutation' },
			type: 'secret',
			cost: { gold: 2 },
			effects: {
				ca: '{discard} un {asset}. Robar un {asset} aleatori.',
				en: '{discard} an {asset}. Draw a random {asset}.'
			}
		}
	]
} satisfies AssetData;
