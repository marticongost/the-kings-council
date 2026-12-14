import type { AssetData } from '#lib/models/cards';

export default {
	title: 'Corsaris',
	properties: ['maritime', 'military', 'illicit'],
	capabilities: [
		{
			title: 'Saqueig',
			type: 'action',
			cost: { strength: 1 },
			effects: 'Resol un {duel} {strength} contra un {player}. Si guanyes, roba-li {gold 2}.'
		}
	]
} satisfies AssetData;
