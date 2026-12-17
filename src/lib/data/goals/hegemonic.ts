import type { GoalData } from '#lib/models/cards';
import { resourceHigherThanKingdomStatGoalReaction } from '../reusable-definitions';

export default {
	title: { ca: 'Hegemònic', en: 'Hegemonic' },
	goalType: 'collective',
	capabilities: [resourceHigherThanKingdomStatGoalReaction('might', 'strength')]
} satisfies GoalData;
