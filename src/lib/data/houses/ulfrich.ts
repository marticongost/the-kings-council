import type { HouseData } from '#lib/models/cards';
import { doubleFavourHouseTrait } from '../reusable-definitions';

export default {
	title: { ca: 'Casa Ulfrich', en: 'House Ulfrich' },
	capabilities: [
		doubleFavourHouseTrait(
			{ ca: 'Al peu del canó', en: "At the cannon's mouth" },
			{ ca: 'en un {duel}', en: 'in a {duel}' }
		)
	]
} satisfies HouseData;
