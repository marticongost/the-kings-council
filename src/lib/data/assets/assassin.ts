import type { AssetData } from '#lib/models/cards';

export default {
	title: { ca: 'Assassí', en: 'Assassin' },
	properties: ['illicit', 'retinue'],
	hidden: true,
	capabilities: [
		{
			title: { ca: 'Que sembli un accident...', en: 'Make it look like an accident...' },
			type: 'secret',
			cost: { gold: 3 },
			effects: {
				ca: "Resoldre un {plot} {input intrigue} contra {input player}. En cas d'èxit, {execute} el jugador designat. Si ets detectat, guanyar {infamy 1}.",
				en: 'Resolve a {plot} {input intrigue} against {input player}. On success, {execute} the designated player. If you are detected, gain {infamy 1}.'
			}
		}
	]
} satisfies AssetData;
