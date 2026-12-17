import type { HouseData } from '#lib/models/cards';
import { biggestHoarderHouseReward } from '../reusable-definitions';

export default {
	title: { ca: 'Casa Morian', en: 'House Morian' },
	capabilities: [
		biggestHoarderHouseReward(
			{ ca: 'Instruments del Senyor', en: 'Instruments of the Lord' },
			'holy',
			['faith', 'intrigue']
		)
	]
} satisfies HouseData;
