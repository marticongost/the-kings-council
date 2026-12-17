import type { LawData } from '#lib/models/cards';

export default {
	title: { ca: 'Llei de reconeixement al mèrit', en: 'Law of Recognition of Merit' },
	capabilities: [
		{
			title: { ca: 'Reconeixement', en: 'Recognition' },
			type: 'constant',
			effects: {
				ca: 'Si està en vigor, les recompenses als majors contribuents a les crisis doblen el seu valor.',
				en: 'While in effect, the rewards for the highest contributors to crises double in value.'
			}
		}
	]
} satisfies LawData;
