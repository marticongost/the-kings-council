import type { Locale } from '#lib/i18n/locales';
import { translate, type LocalizedText } from '#lib/i18n/localized';

interface TriggerData {
	title: LocalizedText;
}

const triggerData: Record<string, TriggerData> = {
	afterDuelDeclared: { title: { ca: 'En declarar-se un duel', en: 'When a duel is declared' } },
	afterResolvingDuel: {
		title: { ca: 'Després de resoldre un duel', en: 'After resolving a duel' }
	},
	afterResolvingAggression: {
		title: { ca: 'Després de resoldre una agressió', en: 'After resolving an aggression' }
	},
	afterResolvingCrisis: {
		title: { ca: 'Després de resoldre una crisi', en: 'After resolving a crisis' }
	},
	whenAcquired: { title: { ca: 'En ser adquirida', en: 'When acquired' } },
	whenInstigatingDuel: { title: { ca: 'Quan declaris un duel', en: 'When you declare a duel' } },
	whenRevealed: { title: { ca: 'En ser revelada', en: 'When revealed' } },
	eventRevealed: {
		title: { ca: 'Quan es reveli un esdeveniment', en: 'When an event is revealed' }
	},
	turnStart: { title: { ca: 'Inici del torn', en: 'Start of turn' } },
	endOfSecretsPhase: {
		title: { ca: 'Final de la fase de secrets', en: 'End of the secrets phase' }
	},
	turnEnd: { title: { ca: 'Final del torn', en: 'End of turn' } },
	gameStart: { title: { ca: 'Inici de la partida', en: 'Start of the game' } },
	gameEnd: { title: { ca: 'Final de la partida', en: 'End of the game' } },
	actionActivated: {
		title: { ca: "Quan s'activi una acció", en: 'When an action is activated' }
	},
	afterWinningDuel: {
		title: { ca: 'Després de guanyar un duel', en: 'After winning a duel' }
	},
	lawSuggested: { title: { ca: 'Quan entri a votació', en: 'When it enters a vote' } },
	voting: { title: { ca: 'Quan votis una llei', en: 'When you vote on a law' } },
	afterVoting: {
		title: { ca: 'Quan conclogui una votació', en: 'When a vote concludes' }
	},
	ownerIsExecuted: { title: { ca: 'Quan siguis executat', en: 'When you are executed' } },
	kingdomMemberExecuted: {
		title: {
			ca: "Quan s'executi un membre del teu regne",
			en: 'When a member of your kingdom is executed'
		}
	},
	playerDiscards: {
		title: { ca: 'Quan descartis una carta', en: 'When you discard a card' }
	},
	spendingFavour: { title: { ca: 'Quan es gasti favor', en: 'When favour is spent' } },
	afterProductionPhase: {
		title: { ca: 'En concloure la fase de producció', en: 'At the end of the production phase' }
	},
	uprisingInOwnKingdom: {
		title: {
			ca: 'Quan el regne pateixi una insurrecció',
			en: 'When the kingdom suffers an uprising'
		}
	}
};

export type TriggerType = keyof typeof triggerData;

export class Trigger {
	readonly type: TriggerType;
	readonly title: string;

	constructor(type: TriggerType, title: string) {
		this.type = type;
		this.title = title;
	}
}

export function getTrigger(type: TriggerType, locale: Locale): Trigger {
	const data = triggerData[type];
	if (!data) {
		throw new Error(`Unknown trigger: ${type}`);
	}
	return new Trigger(type, translate(data.title, locale));
}
