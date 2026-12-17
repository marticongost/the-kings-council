import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Ma dreta', en: 'Right hand' },
	properties: ['retinue'],
	capabilities: [
		{
			type: 'reaction',
			trigger: 'turnStart',
			effects: { ca: 'Guanyar 1 {tactic}.', en: 'Gain 1 {tactic}.' }
		}
	]
} satisfies AssetData;
