import type { GoalData } from '#lib/models/cards';
import { lowKingdomStatGoalReaction } from '../reusable-definitions';

export default {
	title: { ca: 'Autàrtic', en: 'Autarchic' },
	goalType: 'collective',
	capabilities: [lowKingdomStatGoalReaction('wealth')]
} satisfies GoalData;
