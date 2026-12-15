import type { AssetData } from '#lib/models/cards';

export default {
	title: 'Contrabandista',
	properties: ['retinue', 'maritime', 'illicit'],
	hidden: true,
	capabilities: [
		{
			title: 'Mercaderia il·lícita',
			type: 'secret',
			effects:
				"Resol un {plot} {input intrigue} contra el teu regne. Si té èxit, roba 6 cartes de les piles d'{assets}. Pots quedar-te una de les cartes {object} robades; descarta la resta. Si ets detectat per 2+ {kingdom-members}, guanya {infamy 1}."
		}
	]
} satisfies AssetData;
