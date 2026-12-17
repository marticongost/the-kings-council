import type { GoalData } from '#lib/models/cards';
import { biggestHoarderGoalReaction } from '../reusable-definitions';

export default {
	title: { ca: 'Avariciós', en: 'Greedy' },
	goalType: 'personal',
	capabilities: [biggestHoarderGoalReaction({ ca: '{gold}', en: '{gold}' })]
} satisfies GoalData;
