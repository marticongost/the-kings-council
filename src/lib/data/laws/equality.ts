import type { LawData } from '#lib/models/cards';

export default {
	title: { ca: "Llei d'igualtat", en: 'Law of Equality' },
	capabilities: [
		{
			type: 'reaction',
			trigger: 'turnEnd',
			effects: {
				ca: "Si està en vigor, el membre del regne amb més {prestige} dona {prestige 1} al membre del regne amb menys {prestige}. Ignorar l'efecte si la diferència entre tots dos és d'1 {prestige}.",
				en: 'While in effect, the kingdom member with the most {prestige} gives {prestige 1} to the kingdom member with the least {prestige}. Ignore the effect if the difference between both is 1 {prestige}.'
			}
		}
	]
} satisfies LawData;
