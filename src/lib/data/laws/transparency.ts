import type { LawData } from '#lib/models/cards';

export default {
	title: { ca: 'Llei de transparència', en: 'Law of Transparency' },
	capabilities: [
		{
			title: { ca: 'Transparència', en: 'Transparency' },
			type: 'constant',
			effects: {
				ca: 'Mentre estigui en vigor, tots els membres del regne han de jugar amb els recursos visibles.',
				en: 'While in effect, all kingdom members must play with visible resources.'
			}
		}
	]
} satisfies LawData;
