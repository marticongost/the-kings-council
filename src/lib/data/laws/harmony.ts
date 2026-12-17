import type { LawData } from '#lib/models/cards';

export default {
	title: { ca: 'Llei de la concòrdia', en: 'Law of Harmony' },
	capabilities: [
		{
			title: { ca: 'Concòrdia', en: 'Harmony' },
			type: 'constant',
			effects: {
				ca: 'Si està en vigor, incrementa el cost de jugar cartes {agression} en {power 1} (afegit al seu cost normal).',
				en: 'While in effect, increases the cost of playing {agression} cards by {power 1} (added to their normal cost).'
			}
		}
	]
} satisfies LawData;
