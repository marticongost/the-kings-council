import type { ResourceType } from '../models/resources.ts';
import type { ActionSpec, ConstantSpec, ReactionSpec } from '../models/capabilities.ts';
import type { KingdomStatType } from '../models/kingdomstats.ts';
import type { PropertyId } from '../models/properties.ts';

export const kingdomlessGoalClause =
	'Si no formes part de cap regne al final de la partida, no pots complir aquest objectiu.';

export function kingdomGoalReaction(effects: string): ReactionSpec {
	return {
		type: 'reaction',
		trigger: 'gameEnd',
		effects: `${effects} ${kingdomlessGoalClause}`
	};
}

export function kingdomlessCrisisReaction(): ReactionSpec {
	return {
		type: 'reaction',
		trigger: 'whenRevealed',
		effects: 'Si no hi ha {king}, substituir la carta per una altra crisi de la reserva general.'
	};
}

export function highKingdomStatGoalReaction(stat: KingdomStatType): ReactionSpec {
	return kingdomGoalReaction(
		`Guanya {prestige 2} si {${stat}} del teu regne és 4, o {prestige 4} si és 5.`
	);
}

export function lowKingdomStatGoalReaction(stat: KingdomStatType): ReactionSpec {
	return kingdomGoalReaction(
		`Guanya {prestige 2} si {${stat}} del teu regne és 2, o {prestige 4} si és 1.`
	);
}

export function resourceHigherThanKingdomStatGoalReaction(
	kingdomStat: KingdomStatType,
	resource: ResourceType
): ReactionSpec {
	return kingdomGoalReaction(
		`Si {${resource}} > {${kingdomStat}}, guanya tant {prestige} com la diferència (màxim 5).`
	);
}

export function biggestHoarderGoalReaction(kind: string): ReactionSpec {
	return kingdomGoalReaction(
		`Si tens més ${kind} que qualsevol altre jugador del teu regne i en tens com a mínim 1, guanya {prestige} igual a {kingdom-members} (màxim 5).`
	);
}

export function biggestHoarderHouseReward(
	title: string,
	property: PropertyId,
	resources: ResourceType[]
): ActionSpec {
	const rewardMarkup = resources.map((resource) => `{${resource} 1}`).join(' i ');
	return {
		title,
		type: 'action',
		effects: `Guanyar ${rewardMarkup} si tens més {assets} {visible} amb la propietat {${property}} que qualsevol altre {kingdom-member} i en tens com a mínim 1.`
	};
}

export function doubleFavourHouseTrait(title: string, context: string): ConstantSpec {
	return {
		title,
		type: 'constant',
		effects: `Cada torn, el primer {favour} que gastis ${context} compta per 2.`
	};
}

export function productionPerProperty(property: PropertyId, resource: ResourceType): ReactionSpec {
	return {
		type: 'reaction',
		trigger: 'afterProductionPhase',
		effects: `Guanya {${resource}} per cada un dels teus {assets} amb la propietat {${property}}.`
	};
}
