import { type TacticData } from '#lib/models/cards';

export default {
	title: { ca: 'Difamar', en: 'Slander' },
	copies: 2,
	discardBonus: { intrigue: 1 },
	properties: ['machination'],
	capabilities: [
		{
			type: 'secret',
			cost: { power: 2 },
			effects: {
				ca: 'Resol un {plot} {input intrigue} contra {input player}. Si el {plot} té èxit, el jugador escollit perd {prestige 1}. Si ets detectat, guanyar {infamy 1}.',
				en: 'Resolve a {plot} {input intrigue} against {input player}. If the {plot} succeeds, the chosen player loses {prestige 1}. If you are detected, gain {infamy 1}.'
			}
		}
	]
} satisfies TacticData;
