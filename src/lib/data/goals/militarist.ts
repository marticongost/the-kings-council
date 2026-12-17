import type { GoalData } from '#lib/models/cards';
import { highKingdomStatGoalReaction } from '../reusable-definitions';

export default {
	title: { ca: 'Militarista', en: 'Militarist' },
	goalType: 'collective',
	capabilities: [highKingdomStatGoalReaction('might')]
} satisfies GoalData;
