import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Contrabandista', en: 'Smuggler' },
	properties: ['retinue', 'maritime', 'illicit'],
	hidden: true,
	capabilities: [
		{
			title: { ca: 'Mercaderia il·lícita', en: 'Illicit goods' },
			type: 'secret',
			effects: {
				ca: "Resol un {plot} {input intrigue} contra el teu regne. Si té èxit, roba 6 cartes de les piles d'{assets}. Pots quedar-te una de les cartes {object} robades; descarta la resta. Si ets detectat per 2+ {kingdom-members}, guanya {infamy 1}.",
				en: 'Resolve a {plot} {input intrigue} against your kingdom. If successful, steal 6 cards from the {assets} piles. You may keep one of the stolen {object} cards; discard the rest. If you are detected by 2+ {kingdom-members}, gain {infamy 1}.'
			}
		}
	]
} satisfies AssetData;
