import type { HouseData } from '#lib/models/cards';
import { biggestHoarderHouseReward } from '../reusable-definitions';

export default {
	title: { ca: 'Casa Tolgrund', en: 'House Tolgrund' },
	capabilities: [
		biggestHoarderHouseReward({ ca: 'Cridats a la glòria', en: 'Called to glory' }, 'luxury', [
			'gold',
			'intrigue'
		])
	]
} satisfies HouseData;
