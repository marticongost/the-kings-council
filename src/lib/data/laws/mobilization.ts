import type { LawData } from '#lib/models/cards';

export default {
	title: { ca: 'Llei de mobilització', en: 'Law of Mobilization' },
	properties: ['privilege'],
	capabilities: [
		{
			type: 'constant',
			title: { ca: 'Privilegi', en: 'Privilege' },
			effects: {
				ca: '{augments} el {marshal} del regne.',
				en: "{augments} the kingdom's {marshal}."
			}
		},
		{
			type: 'action',
			title: { ca: 'Cridar a files', en: 'Call to Arms' },
			cost: { favour: 1 },
			effects: {
				ca: 'Cada {kingdom-member} perd {any 1} i guanya {strength 1}.',
				en: 'Each {kingdom-member} loses {any 1} and gains {strength 1}.'
			}
		}
	]
} satisfies LawData;
