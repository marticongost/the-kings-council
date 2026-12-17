import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Enginyer', en: 'Engineer' },
	properties: ['military', 'knowledge'],
	capabilities: [
		{
			title: { ca: 'Fortificacions', en: 'Fortifications' },
			type: 'constant',
			effects: {
				ca: 'Les teves aportacions de {strength} a crisis i duels compten una unitat addicional.',
				en: 'Your contributions of {strength} to crises and duels count one additional unit.'
			}
		}
	]
} satisfies AssetData;
