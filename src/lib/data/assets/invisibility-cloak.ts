import type { AssetData } from '#lib/models/cards';

export default {
	title: "Capa d'invisibilitat",
	properties: ['magic', 'object'],
	hidden: true,
	capabilities: [
		{
			title: 'Passar desapercebut',
			type: 'constant',
			effects: '+1 a la {intrigue} als {plots} que iniciïs.'
		}
	]
} satisfies AssetData;
