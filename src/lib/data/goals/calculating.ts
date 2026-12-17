import type { GoalData } from '#lib/models/cards';
import { biggestHoarderGoalReaction } from '../reusable-definitions';

export default {
	title: { ca: 'Calculador', en: 'Calculating' },
	goalType: 'personal',
	capabilities: [biggestHoarderGoalReaction({ ca: '{intrigue}', en: '{intrigue}' })]
} satisfies GoalData;
