import type { GoalData } from '#lib/models/cards';
import { biggestHoarderGoalReaction } from '../reusable-definitions';

export default {
	title: { ca: 'Arcanista', en: 'Arcanist' },
	goalType: 'personal',
	capabilities: [
		biggestHoarderGoalReaction({
			ca: 'cartes amb el tret {magic}',
			en: 'cards with the {magic} trait'
		})
	]
} satisfies GoalData;
