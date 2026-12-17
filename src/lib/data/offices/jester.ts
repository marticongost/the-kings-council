import type { OfficeData } from '#lib/models/cards';

export default {
	title: { ca: 'Bufó', en: 'Jester' },
	capabilities: [
		{
			type: 'reaction',
			trigger: 'turnStart',
			effects: {
				ca: 'Guanya {power 1} o {intrigue 1}. Si cap altre {kingdom-member} té menys {prestige} que tu, guanya {prestige 1}.',
				en: 'Gain {power 1} or {intrigue 1}. If no other {kingdom-member} has less {prestige} than you, gain {prestige 1}.'
			}
		},
		{
			type: 'constant',
			title: { ca: "L'ase dels cops", en: 'The Scapegoat' },
			effects: {
				ca: 'No pots participar en lleis. Aquest càrrec no és compatible amb cap altre: perds els teus altres {offices} i no en pots guanyar de nous.',
				en: 'You cannot participate in laws. This office is incompatible with any other: you lose your other {offices} and cannot gain new ones.'
			}
		},
		{
			title: { ca: 'Ridiculitzar', en: 'Ridicule' },
			type: 'action',
			effects: {
				ca: '{duel} {power} + {intrigue} contra un {kingdom-member}. El perdedor dona {prestige 1} al vencedor. Si el bufó guanya el duel per 2 o més, roba una {tactic} aleatòria al rival.',
				en: '{duel} {power} + {intrigue} against a {kingdom-member}. The loser gives {prestige 1} to the winner. If the jester wins the duel by 2 or more, steal a random {tactic} from the rival.'
			}
		}
	]
} satisfies OfficeData;
