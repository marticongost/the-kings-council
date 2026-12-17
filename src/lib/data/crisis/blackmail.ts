import type { CrisisData } from '#lib/models/cards';

export default {
	title: { ca: 'Xantatge', en: 'Blackmail' },
	test: { ca: '{gold} + {intrigue}', en: '{gold} + {intrigue}' },
	highestContributionReward: {
		ca: 'Guanya ½ de la contribució total a la crisi (arrodonint cap a baix).',
		en: 'Gain ½ of the total contribution to the crisis (rounding down).'
	},
	challenge: {
		text: { ca: '{danger 2}', en: '{danger 2}' },
		compute: () => 2
	},
	notice: {
		ca: 'Si cap {kingdom-member} té {infamy}, reemplaçar per una altra crisi de la reserva.',
		en: 'If no {kingdom-member} has {infamy}, replace it with another crisis from the reserve.'
	},
	penalty: {
		ca: 'Els {kingdom-members} amb més {infamy}, sempre que en tinguin 1+, revelen els seus {assets} {hidden} als {kingdom-members}, i perden {prestige 1} per cada {asset} {hidden} amb les propietats {illicit} o {magic}.',
		en: 'The {kingdom-members} with the most {infamy}, as long as they have 1+, reveal their {assets} {hidden} to the {kingdom-members}, and lose {prestige 1} for each {asset} {hidden} with the {illicit} or {magic} properties.'
	}
} satisfies CrisisData;
