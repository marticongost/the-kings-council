import type { GoalData } from '#lib/models/cards';
import { biggestHoarderGoalReaction } from '../reusable-definitions';

export default {
	title: { ca: 'Golut', en: 'Glutton' },
	goalType: 'personal',
	capabilities: [
		biggestHoarderGoalReaction({
			ca: 'cartes amb el tret {food}',
			en: 'cards with the {food} trait'
		})
	]
} satisfies GoalData;
