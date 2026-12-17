import type { LawData } from '#lib/models/cards';

export default {
	title: { ca: "Llei d'emergència", en: 'Law of Emergency' },
	capabilities: [
		{
			title: { ca: 'Emergència', en: 'Emergency' },
			type: 'constant',
			effects: {
				ca: "Si està en vigor, els súbdits del {king} han de renunciar als X primers recursos que guanyin durant el torn, on X és el nombre d'{kingdom-stats} amb valor 1. A canvi, el {king} augmenta en X × súbdits el {favour} que reparteix cada torn.",
				en: "While in effect, the {king}'s subjects must forgo the first X resources they gain during the turn, where X is the number of {kingdom-stats} with value 1. In exchange, the {king} increases the {favour} they distribute each turn by X × subjects."
			}
		}
	]
} satisfies LawData;
