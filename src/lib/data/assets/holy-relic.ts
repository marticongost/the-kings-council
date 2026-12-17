import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Relíquia sagrada', en: 'Holy relic' },
	properties: ['object', 'holy'],
	capabilities: [
		{
			type: 'reaction',
			trigger: 'eventRevealed',
			cost: { faith: 4 },
			effects: {
				ca: "Si {grace} ≥ 4, descartar l'esdeveniment.",
				en: 'If {grace} ≥ 4, discard the event.'
			}
		}
	]
} satisfies AssetData;
