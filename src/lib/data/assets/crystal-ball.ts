import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Bola de cristall', en: 'Crystal ball' },
	properties: ['magic', 'object'],
	hidden: true,
	capabilities: [
		{
			type: 'reaction',
			trigger: 'turnStart',
			effects: { ca: 'Guanyar {intrigue 1}', en: 'Gain {intrigue 1}' }
		},
		{
			title: { ca: 'Visions del futur', en: 'Visions of the future' },
			type: 'secret',
			cost: { intrigue: 1 },
			effects: {
				ca: "El director de joc t'ensenya en secret les següents 3 cartes de destí.",
				en: 'The game director secretly shows you the next 3 fate cards.'
			}
		}
	]
} satisfies AssetData;
