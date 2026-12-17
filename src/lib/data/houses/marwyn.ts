import type { HouseData } from '#lib/models/cards';
import { biggestHoarderHouseReward } from '../reusable-definitions';

export default {
	title: { ca: 'Casa Marwyn', en: 'House Marwyn' },
	capabilities: [
		biggestHoarderHouseReward({ ca: 'Senyors de les ones', en: 'Lords of the waves' }, 'maritime', [
			'gold',
			'strength'
		])
	]
} satisfies HouseData;
