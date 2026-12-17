import { type TacticData } from '#lib/models/cards';

export default {
	title: { ca: 'Mercat negre', en: 'Black market' },
	copies: 2,
	discardBonus: { power: 1 },
	properties: ['machination'],
	capabilities: [
		{
			title: { ca: 'Tot té un preu', en: 'Everything has a price' },
			type: 'secret',
			cost: { gold: 2 },
			effects: {
				ca: "Resol un {plot} {input intrigue} contra el teu regne. Si té èxit, el director de joc t'ensenya dos {assets} {hidden} aleatoris: pots quedar-te'n un i descartar la resta. Si ets detectat per 2+ {kingdom-members}, guanya {infamy 1}.",
				en: 'Resolve a {plot} {input intrigue} against your kingdom. If it succeeds, the game master shows you two random {assets} {hidden}: you may keep one and discard the rest. If you are detected by 2+ {kingdom-members}, gain {infamy 1}.'
			}
		}
	]
} satisfies TacticData;
