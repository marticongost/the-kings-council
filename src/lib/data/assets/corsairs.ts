import type { AssetData } from '#lib/models/cards';

export default {
	title: 'Corsaris',
	properties: ['maritime', 'military', 'illicit'],
	capabilities: [
		{
			title: 'Saqueig',
			type: 'action',
			effects:
				'Resol un {duel} {strength} contra un {player}. Si guanyes, roba-li {gold 3} i guanya {infamy 1}.'
		}
	]
} satisfies AssetData;
