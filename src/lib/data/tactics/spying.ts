import { type TacticData } from '#lib/models/cards';

export default {
	title: { ca: 'Espiar', en: 'Spy' },
	copies: 3,
	discardBonus: { intrigue: 1 },
	properties: ['machination'],
	capabilities: [
		{
			title: { ca: 'Segueixi aquell carro!', en: 'Follow that cart!' },
			type: 'secret',
			effects: {
				ca: "Resol un {plot} {input intrigue} contra un jugador {input text}. Si el {plot} té èxit, el director de joc t'ensenya en secret les cartes i recursos del jugador escollit. Si ets detectat, guanyar {infamy 1}.",
				en: "Resolve a {plot} {input intrigue} against a player {input text}. If the {plot} succeeds, the game master secretly shows you the chosen player's cards and resources. If you are detected, gain {infamy 1}."
			}
		}
	]
} satisfies TacticData;
