import type { AssetData } from '#lib/models/cards';

export default {
	title: 'Burdell',
	properties: ['land', 'illicit'],
	capabilities: [
		{
			type: 'reaction',
			trigger: 'whenAcquired',
			effects: 'Guanyar {infamy 1}.'
		},
		{
			type: 'reaction',
			trigger: 'turnStart',
			effects: 'Guanyar {gold 1} i {intrigue 1}.'
		},
		{
			title: 'Confidències',
			type: 'action',
			cost: { intrigue: 1 },
			effects: 'Guanyar una {tactic}.'
		}
	]
} satisfies AssetData;
