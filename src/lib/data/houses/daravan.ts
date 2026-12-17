import type { HouseData } from '#lib/models/cards';
import { doubleFavourHouseTrait } from '../reusable-definitions';

export default {
	title: { ca: 'Casa Daravan', en: 'House Daravan' },
	capabilities: [
		doubleFavourHouseTrait(
			{ ca: 'Sempre endavant', en: 'Always forward' },
			{
				ca: "en pagar el cost d'una {tactic}",
				en: 'when paying the cost of a {tactic}'
			}
		)
	]
} satisfies HouseData;
