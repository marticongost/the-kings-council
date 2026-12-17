import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Grimori demoníac', en: 'Demonic grimoire' },
	properties: ['magic', 'object', 'illicit', 'knowledge'],
	hidden: true,
	capabilities: [
		{
			title: { ca: 'Ritual blasfem', en: 'Blasphemous ritual' },
			type: 'secret',
			cost: { power: 1, intrigue: 1 },
			effects: {
				ca: 'Resoldre un {plot} {input intrigue} contra el teu regne. Si té èxit, el teu regne pateix {input check} {wealth -1} o {input check} {stability -1} o {input check} {grace -1} (has de pagar {intrigue}={kingdom-stat-friction}) i tu guanyes {power 3}, {prestige 1} i {infamy 1}.',
				en: 'Resolve a {plot} {input intrigue} against your kingdom. On success, your kingdom suffers {input check} {wealth -1} or {input check} {stability -1} or {input check} {grace -1} (you must pay {intrigue}={kingdom-stat-friction}) and you gain {power 3}, {prestige 1} and {infamy 1}.'
			}
		}
	]
} satisfies AssetData;
