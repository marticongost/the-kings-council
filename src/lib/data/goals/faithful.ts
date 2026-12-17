import type { GoalData } from '#lib/models/cards';
import { highKingdomStatGoalReaction } from '../reusable-definitions';

export default {
	title: { ca: 'Creient', en: 'Faithful' },
	goalType: 'collective',
	capabilities: [highKingdomStatGoalReaction('grace')]
} satisfies GoalData;
