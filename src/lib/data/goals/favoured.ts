import type { GoalData } from '#lib/models/cards';
import { biggestHoarderGoalReaction } from '../reusable-definitions';

export default {
	title: { ca: 'Afavorit', en: 'Favoured' },
	goalType: 'personal',
	capabilities: [
		{
			type: 'reaction',
			trigger: 'whenRevealed',
			effects: {
				ca: 'Si ets el {king}, descarta aquesta carta i roba un altre objectiu personal.',
				en: 'If you are the {king}, discard this card and draw another personal goal.'
			}
		},
		biggestHoarderGoalReaction({ ca: '{favour}', en: '{favour}' })
	]
} satisfies GoalData;
