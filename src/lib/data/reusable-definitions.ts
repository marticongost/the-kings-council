import { joinLocalized, type LocalizedText } from '#lib/i18n/localized';
import type { ResourceType } from '../models/resources.ts';
import type { ActionSpec, ConstantSpec, ReactionSpec, SecretSpec } from '../models/capabilities.ts';
import type { KingdomStatType } from '../models/kingdomstats.ts';
import type { PropertyId } from '../models/properties.ts';

export const kingdomlessGoalClause: LocalizedText = {
	ca: 'Si no formes part de cap regne al final de la partida, no pots complir aquest objectiu.',
	en: 'If you are not part of any kingdom at the end of the game, you cannot complete this objective.'
};

export function kingdomGoalReaction(effects: LocalizedText): ReactionSpec {
	return {
		type: 'reaction',
		trigger: 'gameEnd',
		effects: joinLocalized([effects, kingdomlessGoalClause])
	};
}

export const kingdomlessCrisisNotice: LocalizedText = {
	ca: 'Si no hi ha {king}, reemplaçar per una altra crisi de la reserva.',
	en: 'If there is no {king}, replace it with another crisis from the reserve.'
};

export const kingdomlessDiscardNotice: LocalizedText = {
	ca: 'Si no hi ha {king}, descartar la carta i robar-ne una altra.',
	en: 'If there is no {king}, discard the card and draw another one.'
};

export function highKingdomStatGoalReaction(stat: KingdomStatType): ReactionSpec {
	return kingdomGoalReaction({
		ca: `Guanya {prestige 2} si {${stat}} del teu regne és 4, o {prestige 5} si és 5.`,
		en: `Gain {prestige 2} if your kingdom's {${stat}} is 4, or {prestige 5} if it is 5.`
	});
}

export function lowKingdomStatGoalReaction(stat: KingdomStatType): ReactionSpec {
	return kingdomGoalReaction({
		ca: `Guanya {prestige 2} si {${stat}} del teu regne és 2, o {prestige 4} si és 1.`,
		en: `Gain {prestige 2} if your kingdom's {${stat}} is 2, or {prestige 4} if it is 1.`
	});
}

export function resourceHigherThanKingdomStatGoalReaction(
	kingdomStat: KingdomStatType,
	resource: ResourceType
): ReactionSpec {
	return kingdomGoalReaction({
		ca: `Si {${resource}} > {${kingdomStat}}, guanya tant {prestige} com la diferència (màxim 5).`,
		en: `If {${resource}} > {${kingdomStat}}, gain {prestige} equal to the difference (maximum 5).`
	});
}

export function biggestHoarderGoalReaction(kind: LocalizedText): ReactionSpec {
	return kingdomGoalReaction({
		ca: `Si tens més ${kind.ca} que qualsevol altre jugador del teu regne i en tens com a mínim 1, guanya {prestige} igual a {kingdom-members} (màxim 5).`,
		en: `If you have more ${kind.en} than any other player in your kingdom and at least 1, gain {prestige} equal to {kingdom-members} (maximum 5).`
	});
}

export function biggestHoarderHouseReward(
	title: LocalizedText,
	property: PropertyId,
	resources: ResourceType[]
): ActionSpec {
	const rewards = (separator: string) =>
		resources.map((resource) => `{${resource} 1}`).join(separator);
	return {
		title,
		type: 'action',
		effects: {
			ca: `Guanyar ${rewards(' i ')} si tens més {assets} {visible} amb la propietat {${property}} que qualsevol altre {kingdom-member} i en tens com a mínim 1.`,
			en: `Gain ${rewards(' and ')} if you have more {assets} {visible} with the ${property} property than any other {kingdom-member} and at least 1.`
		}
	};
}

export function doubleFavourHouseTrait(title: LocalizedText, context: LocalizedText): ConstantSpec {
	return {
		title,
		type: 'constant',
		effects: {
			ca: `Cada torn, el primer {favour} que gastis ${context.ca} compta per 2.`,
			en: `Each turn, the first {favour} you spend ${context.en} counts as 2.`
		}
	};
}

export function productionPerProperty(property: PropertyId, resource: ResourceType): ReactionSpec {
	return {
		type: 'reaction',
		trigger: 'afterProductionPhase',
		effects: {
			ca: `Guanya {${resource}} per cada un dels teus {assets} amb la propietat {${property}}.`,
			en: `Gain {${resource}} for each of your {assets} with the ${property} property.`
		}
	};
}

export type ReusableSpec = ReactionSpec | ActionSpec | ConstantSpec | SecretSpec;
