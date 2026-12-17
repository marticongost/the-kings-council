import type { GoalData } from '#lib/models/cards';
import { biggestHoarderGoalReaction } from '../reusable-definitions';

export default {
	title: { ca: 'Poderós', en: 'Mighty' },
	goalType: 'personal',
	capabilities: [
		biggestHoarderGoalReaction({
			ca: '{strength}',
			en: '{strength}'
		})
	]
} satisfies GoalData;
