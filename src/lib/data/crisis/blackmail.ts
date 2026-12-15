import type { CrisisData } from '#lib/models/cards';

export default {
	title: 'Xantatge',
	test: '{gold} + {intrigue}',
	highestContributionReward: 'Guanya ½ de la contribució total a la crisi (arrodonint cap a baix).',
	challenge: {
		text: '{danger 2}',
		compute: () => 2
	},
	penalty:
		'El regne pateix {stability -1}. Els membres del regne amb més {infamy}, sempre que en tinguin com a mínim 1, revelen els seus {assets} {hidden} als {kingdom-members}, i perden {prestige 1} per cada {asset} {hidden} amb les propietats {illicit} o {magic}.'
} satisfies CrisisData;
