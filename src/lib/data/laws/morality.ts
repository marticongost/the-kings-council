import type { LawData } from '#lib/models/cards';

export default {
	title: { ca: 'Llei de moralitat', en: 'Law of Morality' },
	properties: ['privilege'],
	capabilities: [
		{
			type: 'constant',
			title: { ca: 'Privilegi', en: 'Privilege' },
			effects: {
				ca: '{augments} el {bishop} del regne.',
				en: "{augments} the kingdom's {bishop}."
			}
		},
		{
			type: 'action',
			title: { ca: 'Denunciar els excessos', en: 'Denounce Excesses' },
			cost: { favour: 1 },
			effects: {
				ca: "Seleccionar dos {kingdom-member} (excloent el {bishop}): si un dels {kingdom-members} seleccionats té més {assets} {visible} i {prestige} que l'altre, ha d'escollir entre donar {prestige 1} a l'altre {player} o donar un dels seus {assets} {visible} al {bishop}.",
				en: 'Select two {kingdom-member} (excluding the {bishop}): if one of the selected {kingdom-members} has more {assets} {visible} and {prestige} than the other, they must choose between giving {prestige 1} to the other {player} or giving one of their {assets} {visible} to the {bishop}.'
			}
		}
	]
} satisfies LawData;
