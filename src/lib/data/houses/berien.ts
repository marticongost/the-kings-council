import type { HouseData } from '#lib/models/cards';
import { biggestHoarderHouseReward } from '../reusable-definitions';

export default {
	title: { ca: 'Casa Berien', en: 'House Berien' },
	capabilities: [
		biggestHoarderHouseReward(
			{ ca: "L'escut del regne", en: 'The shield of the kingdom' },
			'military',
			['strength', 'power']
		)
	]
} satisfies HouseData;
