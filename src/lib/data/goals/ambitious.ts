import type { GoalData } from '#lib/models/cards';
import { biggestHoarderGoalReaction } from '../reusable-definitions';

export default {
	title: { ca: 'Ambiciós', en: 'Ambitious' },
	goalType: 'personal',
	capabilities: [biggestHoarderGoalReaction({ ca: '{power}', en: '{power}' })]
} satisfies GoalData;
