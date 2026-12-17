import type { LawData } from '#lib/models/cards';

export default {
	title: { ca: 'Llei de promeses vinculants', en: 'Law of Binding Promises' },
	capabilities: [
		{
			title: { ca: 'Promeses vinculants', en: 'Binding Promises' },
			type: 'constant',
			effects: {
				ca: "Les promeses fetes durant un intercanvi són vinculants. Si no es poden satisfer en el termini acordat, l'infractor perd {prestige 1}.",
				en: 'Promises made during an exchange are binding. If they cannot be fulfilled by the agreed deadline, the offender loses {prestige 1}.'
			}
		}
	]
} satisfies LawData;
