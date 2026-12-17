import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Burdell', en: 'Brothel' },
	properties: ['land', 'illicit'],
	capabilities: [
		{
			type: 'reaction',
			trigger: 'whenAcquired',
			effects: { ca: 'Guanyar {infamy 1}.', en: 'Gain {infamy 1}.' }
		},
		{
			type: 'reaction',
			trigger: 'turnStart',
			effects: { ca: 'Guanyar {gold 1} i {intrigue 1}.', en: 'Gain {gold 1} and {intrigue 1}.' }
		},
		{
			title: { ca: 'Confidències', en: 'Confidences' },
			type: 'action',
			cost: { intrigue: 1 },
			effects: { ca: 'Guanyar una {tactic}.', en: 'Gain a {tactic}.' }
		}
	]
} satisfies AssetData;
