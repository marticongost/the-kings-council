import type { GoalData } from '#lib/models/cards';
import { resourceHigherThanKingdomStatGoalReaction } from '../reusable-definitions';

export default {
	title: { ca: 'Monopolista', en: 'Monopolist' },
	goalType: 'collective',
	capabilities: [resourceHigherThanKingdomStatGoalReaction('wealth', 'gold')]
} satisfies GoalData;
