import type { GoalData } from '#lib/models/cards';
import { biggestHoarderGoalReaction } from '../reusable-definitions';

export default {
	title: { ca: 'Piadós', en: 'Pious' },
	goalType: 'personal',
	capabilities: [
		biggestHoarderGoalReaction({
			ca: '{faith}',
			en: '{faith}'
		})
	]
} satisfies GoalData;
