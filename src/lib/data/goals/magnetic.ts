import type { GoalData } from '#lib/models/cards';
import { biggestHoarderGoalReaction } from '../reusable-definitions';

export default {
	title: { ca: 'Magnètic', en: 'Magnetic' },
	goalType: 'personal',
	capabilities: [
		biggestHoarderGoalReaction({
			ca: 'cartes amb el tret {retinue}',
			en: 'cards with the {retinue} trait'
		})
	]
} satisfies GoalData;
