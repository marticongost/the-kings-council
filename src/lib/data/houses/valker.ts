import type { HouseData } from '#lib/models/cards';
import { doubleFavourHouseTrait } from '../reusable-definitions';

export default {
	title: { ca: 'Casa Valker', en: 'House Valker' },
	capabilities: [
		doubleFavourHouseTrait(
			{ ca: 'Diplomàcia astuta', en: 'Cunning diplomacy' },
			{
				ca: 'en contribuir a una {vote}',
				en: 'when contributing to a {vote}'
			}
		)
	]
} satisfies HouseData;
