import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: "Capa d'invisibilitat", en: 'Invisibility cloak' },
	properties: ['magic', 'object'],
	hidden: true,
	capabilities: [
		{
			title: { ca: 'Passar desapercebut', en: 'Go unnoticed' },
			type: 'constant',
			effects: {
				ca: '+1 a la {intrigue} als {plots} que iniciïs.',
				en: '+1 to {intrigue} for the {plots} you initiate.'
			}
		}
	]
} satisfies AssetData;
