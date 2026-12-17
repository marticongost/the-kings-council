import type { GoalData } from '#lib/models/cards';
import { lowKingdomStatGoalReaction } from '../reusable-definitions';

export default {
	title: { ca: 'Pacifista', en: 'Pacifist' },
	goalType: 'collective',
	capabilities: [lowKingdomStatGoalReaction('might')]
} satisfies GoalData;
