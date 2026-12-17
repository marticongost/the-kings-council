import type { HouseData } from '#lib/models/cards';
import { biggestHoarderHouseReward } from '../reusable-definitions';

export default {
	title: { ca: 'Casa Helstrym', en: 'House Helstrym' },
	capabilities: [
		biggestHoarderHouseReward({ ca: 'Déu, Rei i família', en: 'God, King and family' }, 'retinue', [
			'strength',
			'faith'
		])
	]
} satisfies HouseData;
