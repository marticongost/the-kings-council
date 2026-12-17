import type { LawData } from '#lib/models/cards';

export default {
	title: { ca: 'Llei de supervisió reial', en: 'Law of Royal Oversight' },
	capabilities: [
		{
			title: { ca: 'Supervisió', en: 'Oversight' },
			type: 'constant',
			effects: {
				ca: 'Si està en vigor, els vots del {king} compten el doble.',
				en: "While in effect, the {king}'s votes count double."
			}
		}
	]
} satisfies LawData;
