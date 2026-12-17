import { type TacticData } from '#lib/models/cards';

export default {
	title: { ca: 'Corrupció', en: 'Corruption' },
	copies: 2,
	discardBonus: { power: 1 },
	properties: ['machination', 'selfishness'],
	capabilities: [
		{
			title: { ca: 'Segur que ningú ho notarà...', en: 'Surely no one will notice...' },
			type: 'secret',
			effects: {
				ca: 'Resol un {plot} {input intrigue} contra el teu regne. Si té èxit, el regne rep {wealth -1} (has de pagar {intrigue}={kingdom-stat-friction}) i tu guanyes {prestige 1} i {gold 1}. Si ets detectat per 2+ {kingdom-members}, guanyar {infamy 1}.',
				en: 'Resolve a {plot} {input intrigue} against your kingdom. If it succeeds, the kingdom suffers {wealth -1} (you must pay {intrigue}={kingdom-stat-friction}) and you gain {prestige 1} and {gold 1}. If you are detected by 2+ {kingdom-members}, gain {infamy 1}.'
			}
		}
	]
} satisfies TacticData;
