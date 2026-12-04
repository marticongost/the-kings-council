import type { CommonData } from '#lib/models/cards';

export default {
	title: 'Indicacions',
	capabilities: [
		{
			type: 'indication',
			title: 'Vigilar',
			effects:
				'Paga {input intrigue} per establir {vigilance} a aquesta mateixa quantitat. {spy-master}: ignora {input kingdom-members}.'
		},
		{
			type: 'indication',
			title: 'Adquisicions',
			effects: '1. {input gold} {input text} 2. {input gold} {input text}'
		},
		{
			type: 'indication',
			title: 'Contribuir a la crisi',
			effects:
				'{input gold} {input power} {input strength} {input faith} {input intrigue} {input favour}'
		}
	]
} satisfies CommonData;
