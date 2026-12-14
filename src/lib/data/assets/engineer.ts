import type { AssetData } from '#lib/models/cards';

export default {
	title: 'Enginyer',
	properties: ['military', 'knowledge'],
	capabilities: [
		{
			title: 'Fortificacions',
			type: 'constant',
			effects: 'Les teves aportacions de {strength} a crisis i duels compten una unitat addicional.'
		}
	]
} satisfies AssetData;
