import type { LawData } from '#lib/models/cards';

export default {
	title: { ca: 'Llei de prudència econòmica', en: 'Law of Economic Caution' },
	capabilities: [
		{
			type: 'constant',
			title: { ca: 'Prudència econòmica', en: 'Economic Caution' },
			effects: {
				ca: "Si està en vigor els jugadors queden limitats a una sola compra durant la {assets-bid}. Poden seguir fent dues apostes, però només una d'elles podrà tenir èxit: si ja han adquirit un actiu a la primera aposta, la segona aposta serà ignorada.",
				en: 'While in effect, players are limited to a single purchase during the {assets-bid}. They may still make two bids, but only one of them can succeed: if they have already acquired an asset on the first bid, the second bid is ignored.'
			}
		}
	]
} satisfies LawData;
