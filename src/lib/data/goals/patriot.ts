import type { GoalData } from '#lib/models/cards';
import { highKingdomStatGoalReaction } from '../reusable-definitions';

export default {
	title: { ca: 'Patriota', en: 'Patriot' },
	goalType: 'collective',
	capabilities: [highKingdomStatGoalReaction('stability')]
} satisfies GoalData;
