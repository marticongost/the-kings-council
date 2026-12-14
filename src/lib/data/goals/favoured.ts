import type { GoalData } from '#lib/models/cards';
import { biggestHoarderGoalReaction } from '../reusable-definitions';

export default {
	title: 'Afavorit',
	goalType: 'personal',
	capabilities: [
		{
			type: 'reaction',
			trigger: 'whenRevealed',
			effects: 'Si ets el {king}, descarta aquesta carta i roba un altre objectiu personal.'
		},
		biggestHoarderGoalReaction('{favour}')
	]
} satisfies GoalData;
