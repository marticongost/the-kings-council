import { type TacticData } from '#lib/models/cards';

export default {
	title: { ca: 'Depravació', en: 'Depravity' },
	copies: 2,
	discardBonus: { faith: 1 },
	properties: ['machination', 'selfishness'],
	capabilities: [
		{
			title: { ca: 'Llop amb pell de xai', en: "Wolf in sheep's clothing" },
			type: 'secret',
			effects: {
				ca: 'Resol un {plot} {input intrigue} contra el teu regne. Si té èxit, el regne rep {grace -1} (has de pagar {intrigue}={kingdom-stat-friction}) i tu guanyes {prestige 1} i {faith 1}. Si ets detectat per 2+ {kingdom-members}, guanyar {infamy 1}.',
				en: 'Resolve a {plot} {input intrigue} against your kingdom. If it succeeds, the kingdom suffers {grace -1} (you must pay {intrigue}={kingdom-stat-friction}) and you gain {prestige 1} and {faith 1}. If you are detected by 2+ {kingdom-members}, gain {infamy 1}.'
			}
		}
	]
} satisfies TacticData;
