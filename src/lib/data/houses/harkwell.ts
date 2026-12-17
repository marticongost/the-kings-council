import type { HouseData } from '#lib/models/cards';
import { biggestHoarderHouseReward } from '../reusable-definitions';

export default {
	title: { ca: 'Casa Harkwell', en: 'House Harkwell' },
	capabilities: [
		biggestHoarderHouseReward(
			{ ca: 'Guardians del coneixement', en: 'Guardians of knowledge' },
			'knowledge',
			['power', 'intrigue']
		)
	]
} satisfies HouseData;
