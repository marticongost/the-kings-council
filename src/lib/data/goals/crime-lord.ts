import type { GoalData } from '#lib/models/cards';
import { biggestHoarderGoalReaction } from '../reusable-definitions';

export default {
	title: { ca: 'Senyor del crim', en: 'Crime lord' },
	goalType: 'personal',
	capabilities: [
		biggestHoarderGoalReaction({
			ca: 'cartes amb el tret {illicit}',
			en: 'cards with the {illicit} trait'
		})
	]
} satisfies GoalData;
