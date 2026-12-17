import type { GoalData } from '#lib/models/cards';
import { biggestHoarderGoalReaction } from '../reusable-definitions';

export default {
	title: { ca: 'Reservat', en: 'Reserved' },
	goalType: 'personal',
	capabilities: [
		biggestHoarderGoalReaction({
			ca: '{assets} {hidden}',
			en: '{assets} {hidden}'
		})
	]
} satisfies GoalData;
