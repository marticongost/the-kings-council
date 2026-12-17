import type { GoalData } from '#lib/models/cards';
import { biggestHoarderGoalReaction } from '../reusable-definitions';

export default {
	title: { ca: 'Deliris de grandesa', en: 'Delusions of grandeur' },
	goalType: 'personal',
	capabilities: [biggestHoarderGoalReaction({ ca: '{tactics}', en: '{tactics}' })]
} satisfies GoalData;
