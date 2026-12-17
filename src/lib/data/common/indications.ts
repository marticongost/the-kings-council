import type { CommonData } from '#lib/models/cards';

export default {
	title: { ca: 'Indicacions', en: 'Indications' },
	hidden: true,
	capabilities: [
		{
			type: 'indication',
			title: { ca: 'Vigilar', en: 'Watch' },
			effects: {
				ca: 'Paga {input intrigue} per establir {vigilance} a aquesta mateixa quantitat.',
				en: 'Pay {input intrigue} to set {vigilance} to that same amount.'
			}
		},
		{
			type: 'indication',
			title: { ca: 'Adquisicions', en: 'Acquisitions' },
			effects: {
				ca: '1. {input gold} {input text} 2. {input gold} {input text}',
				en: '1. {input gold} {input text} 2. {input gold} {input text}'
			}
		},
		{
			type: 'indication',
			title: { ca: 'Contribuir a la crisi', en: 'Contribute to the crisis' },
			effects: {
				ca: '{input gold} {input power} {input strength} {input faith} {input intrigue} {input favour}',
				en: '{input gold} {input power} {input strength} {input faith} {input intrigue} {input favour}'
			}
		}
	]
} satisfies CommonData;
