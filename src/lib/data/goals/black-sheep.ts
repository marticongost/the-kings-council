import type { GoalData } from '#lib/models/cards';
import { lowKingdomStatGoalReaction } from '../reusable-definitions';

export default {
	title: { ca: 'Ovella negra', en: 'Black sheep' },
	goalType: 'collective',
	capabilities: [lowKingdomStatGoalReaction('stability')]
} satisfies GoalData;
