import type { GoalData } from '#lib/models/cards';
import { biggestHoarderGoalReaction } from '../reusable-definitions';

export default {
	title: { ca: 'Opulent', en: 'Opulent' },
	goalType: 'personal',
	capabilities: [
		biggestHoarderGoalReaction({
			ca: 'cartes amb el tret {luxury}',
			en: 'cards with the {luxury} trait'
		})
	]
} satisfies GoalData;
