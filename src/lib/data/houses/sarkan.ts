import type { HouseData } from '#lib/models/cards';
import { doubleFavourHouseTrait } from '../reusable-definitions';

export default {
	title: { ca: 'Casa Sarkan', en: 'House Sarkan' },
	capabilities: [
		doubleFavourHouseTrait(
			{ ca: 'Comerciants despiadats', en: 'Ruthless merchants' },
			{ ca: 'a la {assets-bid}', en: 'at the {assets-bid}' }
		)
	]
} satisfies HouseData;
