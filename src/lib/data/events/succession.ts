import type { EventData } from '#lib/models/cards';

export default {
	title: { ca: 'Disputa dinàstica', en: 'Dynastic Dispute' },
	capabilities: [
		{
			type: 'reaction',
			trigger: 'turnEnd',
			effects: {
				ca: 'Resoldre una {succession-struggle}.',
				en: 'Resolve a {succession-struggle}.'
			}
		}
	]
} satisfies EventData;
