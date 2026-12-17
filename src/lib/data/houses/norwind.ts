import type { HouseData } from '#lib/models/cards';
import { doubleFavourHouseTrait } from '../reusable-definitions';

export default {
	title: { ca: 'Casa Norwind', en: 'House Norwind' },
	capabilities: [
		doubleFavourHouseTrait(
			{ ca: "Nissaga d'herois", en: 'Lineage of heroes' },
			{ ca: 'com a contribució a la crisi', en: 'as a contribution to the crisis' }
		)
	]
} satisfies HouseData;
