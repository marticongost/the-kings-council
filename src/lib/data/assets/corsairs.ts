import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Corsaris', en: 'Corsairs' },
	properties: ['maritime', 'military', 'illicit'],
	capabilities: [
		{
			title: { ca: 'Saqueig', en: 'Plunder' },
			type: 'action',
			effects: {
				ca: 'Resol un {duel} {strength} contra un {player}. Si guanyes, roba-li {gold 3} i guanya {infamy 1}.',
				en: 'Resolve a {duel} {strength} against a {player}. If you win, steal {gold 3} from them and gain {infamy 1}.'
			}
		}
	]
} satisfies AssetData;
