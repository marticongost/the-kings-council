import { type TacticData } from '#lib/models/cards';

export default {
	title: { ca: 'Replegament', en: 'Withdrawal' },
	copies: 2,
	discardBonus: { strength: 1 },
	properties: ['machination', 'selfishness'],
	capabilities: [
		{
			title: { ca: 'No els calen les meves tropes...', en: 'They do not need my troops...' },
			type: 'secret',
			effects: {
				ca: 'Resol un {plot} {input intrigue} contra el teu regne. Si té èxit, el regne rep {might -1} (has de pagar {intrigue}={kingdom-stat-friction}) i tu guanyes {prestige 1} i {strength 1}. Si ets detectat per 2+ {kingdom-members}, guanya {infamy 1}.',
				en: 'Resolve a {plot} {input intrigue} against your kingdom. If it succeeds, the kingdom suffers {might -1} (you must pay {intrigue}={kingdom-stat-friction}) and you gain {prestige 1} and {strength 1}. If you are detected by 2+ {kingdom-members}, gain {infamy 1}.'
			}
		}
	]
} satisfies TacticData;
