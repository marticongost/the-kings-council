import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Contactes polítics', en: 'Political contacts' },
	properties: ['illicit', 'retinue'],
	hidden: true,
	capabilities: [
		{
			title: { ca: 'Engreixar la roda', en: 'Grease the wheels' },
			type: 'secret',
			cost: { gold: 1 },
			effects: { ca: 'Guanyar {power 2}.', en: 'Gain {power 2}.' }
		}
	]
} satisfies AssetData;
