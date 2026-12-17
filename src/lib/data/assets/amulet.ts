import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Amulet', en: 'Amulet' },
	properties: ['magic', 'object'],
	hidden: true,
	capabilities: [
		{
			type: 'reaction',
			trigger: 'ownerIsExecuted',
			cost: { power: 2 },
			effects: {
				ca: "Descartar aquesta carta per evitar els efectes de l'execució.",
				en: 'Discard this card to avoid the effects of the execution.'
			}
		}
	]
} satisfies AssetData;
