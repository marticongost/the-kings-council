import type { LawData } from '#lib/models/cards';

export default {
	title: { ca: 'Llei de crèdit', en: 'Law of Credit' },
	properties: ['privilege'],
	capabilities: [
		{
			type: 'constant',
			title: { ca: 'Privilegi', en: 'Privilege' },
			effects: {
				ca: '{augments} el {treasurer} del regne. Deute: {perm-input number}.',
				en: "{augments} the kingdom's {treasurer}. Debt: {perm-input number}."
			}
		},
		{
			type: 'action',
			title: { ca: 'Demanar crèdit', en: 'Request Credit' },
			cost: { favour: 1 },
			effects: {
				ca: 'Augmentar Deute en X i guanyar X {gold}. Deute no pot superar {wealth}.',
				en: 'Increase Debt by X and gain X {gold}. Debt cannot exceed {wealth}.'
			}
		},
		{
			type: 'reaction',
			trigger: 'turnStart',
			effects: {
				ca: 'Si Deute > 0: el {treasurer} paga {gold} = Deute; si no pot, {wealth -1}. A continuació, reduir Deute en 1.',
				en: 'If Debt > 0: the {treasurer} pays {gold} = Debt; if unable, {wealth -1}. Then reduce Debt by 1.'
			}
		}
	]
} satisfies LawData;
