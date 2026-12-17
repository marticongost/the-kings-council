import type { GoalData } from '#lib/models/cards';

export default {
	title: { ca: 'Usurpador', en: 'Usurper' },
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
		{
			type: 'reaction',
			trigger: 'gameStart',
			effects: {
				ca: 'Escull un {perm-input kingdom}. Marca la casella {perm-input check} quan siguis coronat com a {king} del {kingdom} escollit.',
				en: 'Choose a {perm-input kingdom}. Check the {perm-input check} box when you are crowned as the {king} of the chosen {kingdom}.'
			}
		},
		{
			type: 'reaction',
			trigger: 'gameEnd',
			effects: {
				ca: 'Si la casella està marcada, guanya {prestige 5}.',
				en: 'If the box is checked, gain {prestige 5}.'
			}
		}
	]
} satisfies GoalData;
