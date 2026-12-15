import { type TacticData } from '#lib/models/cards';

export default {
	title: 'Mercat negre',
	copies: 2,
	discardBonus: { power: 1 },
	properties: ['machination'],
	capabilities: [
		{
			title: 'Tot té un preu',
			type: 'secret',
			cost: { gold: 2 },
			effects:
				"Resol un {plot} {input intrigue} contra el teu regne. Si té èxit, el director de joc t'ensenya dos {assets} {hidden} aleatoris: pots quedar-te'n un i descartar la resta. Si ets detectat per 2+ {kingdom-members}, guanya {infamy 1}."
		}
	]
} satisfies TacticData;
