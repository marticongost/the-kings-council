import type { GoalData } from '#lib/models/cards';
import { biggestHoarderGoalReaction } from '../reusable-definitions';

export default {
	title: { ca: 'Terratinent', en: 'Landowner' },
	goalType: 'personal',
	capabilities: [
		biggestHoarderGoalReaction({
			ca: 'cartes amb el tret {land}',
			en: 'cards with the {land} trait'
		})
	]
} satisfies GoalData;
