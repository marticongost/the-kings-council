import type { Locale } from '#lib/i18n/locales';
import { translate, type LocalizedText } from '#lib/i18n/localized';
import type { SimulatorState } from '../../routes/[locale=locale]/simulator/simulatorstate.svelte';
import type { KingdomState } from '../../routes/[locale=locale]/simulator/types';
import { buildCapability, type Capability, type CapabilitySpec } from './capabilities';
import { getProperty, type Property, type PropertyId } from './properties';
import { ResourceSet, type ResourceSetProps } from './resourcesets';

export const cardTypes = [
	'common',
	'office',
	'goal',
	'event',
	'crisis',
	'law',
	'tactic',
	'asset',
	'house'
] as const;

export type CardType = (typeof cardTypes)[number];

export interface CardData {
	title: LocalizedText;
	/** A short condition or reminder shown above the card's capabilities. */
	notice?: LocalizedText;
	capabilities?: ReadonlyArray<CapabilitySpec>;
	properties?: ReadonlyArray<PropertyId>;
	/** Number of physical copies of this card included in its deck. */
	copies?: number;
}

export abstract class BaseCard {
	readonly id: string;
	readonly title: string;
	readonly notice?: string;
	readonly capabilities: Array<Capability>;
	readonly copies: number;
	abstract readonly type: CardType;
	private readonly ownProperties: ReadonlyArray<PropertyId>;
	private readonly locale: Locale;

	constructor(
		id: string,
		{ title, notice, capabilities, properties, copies = 1 }: CardData,
		locale: Locale
	) {
		this.id = id;
		this.locale = locale;
		this.title = translate(title, locale);
		this.notice = notice ? translate(notice, locale) : undefined;
		this.capabilities = capabilities
			? capabilities.map((capability) => buildCapability(capability, locale))
			: [];
		this.copies = copies;
		this.ownProperties = properties ?? [];
	}

	/**
	 * Indicates whether the card is kept secret from other players (true) or must be
	 * shown publicly (false).
	 */
	get hidden(): boolean {
		return true;
	}

	/**
	 * Indicates whether the card is non-transferable and cannot take part in a trade.
	 */
	get permanent(): boolean {
		return false;
	}

	get properties(): ReadonlySet<Property> {
		return new Set(
			[this.type, ...this.ownProperties].map((property) => getProperty(property, this.locale))
		);
	}
}

export interface CommonData extends CardData {
	hidden?: boolean;
}

export class Common extends BaseCard {
	override readonly type = 'common';
	private readonly _hidden: boolean;

	constructor(id: string, { hidden = false, ...base }: CommonData, locale: Locale) {
		super(id, base, locale);
		this._hidden = hidden;
	}

	override get hidden(): boolean {
		return this._hidden;
	}

	override get permanent(): boolean {
		return true;
	}
}

export type EventData = CardData;

export class Event extends BaseCard {
	override readonly type = 'event';
}

export interface CrisischallengeData {
	/** Description shown on the card, in effect marks. */
	text: LocalizedText;
	/** Danger the challenge token adds to the crisis, for the kingdom facing it. */
	compute: (state: SimulatorState, kingdom: KingdomState) => number;
}

export interface Crisischallenge {
	text: string;
	compute: (state: SimulatorState, kingdom: KingdomState) => number;
}

export interface CrisisData extends CardData {
	test: LocalizedText;
	/** What a challenge token adds to the difficulty of the crisis. */
	challenge: CrisischallengeData;
	penalty: LocalizedText;
	highestContributionReward: LocalizedText;
}

export class Crisis extends BaseCard {
	override readonly type = 'crisis';

	readonly test: string;
	readonly challenge: Crisischallenge;
	readonly penalty: string;
	readonly highestContributionReward: string;

	constructor(
		id: string,
		{ test, challenge, penalty, highestContributionReward, ...base }: CrisisData,
		locale: Locale
	) {
		super(id, base, locale);
		this.test = translate(test, locale);
		this.challenge = { text: translate(challenge.text, locale), compute: challenge.compute };
		this.penalty = translate(penalty, locale);
		this.highestContributionReward = translate(highestContributionReward, locale);
	}
}

export interface OfficeData extends CardData {
	hidden?: boolean;
}

export class Office extends BaseCard {
	override readonly type = 'office';
	private readonly _hidden: boolean;

	constructor(id: string, { hidden = false, ...base }: OfficeData, locale: Locale) {
		super(id, base, locale);
		this._hidden = hidden;
	}

	override get hidden(): boolean {
		return this._hidden;
	}

	override get permanent(): boolean {
		return true;
	}
}

export type GoalType = 'collective' | 'personal';

export interface GoalData extends CardData {
	goalType: GoalType;
}

export class Goal extends BaseCard {
	override readonly type = 'goal';
	readonly goalType: GoalType;

	constructor(id: string, { goalType, ...base }: GoalData, locale: Locale) {
		super(id, base, locale);
		this.goalType = goalType;
	}

	override get permanent(): boolean {
		return true;
	}
}

export interface TacticData extends CardData {
	discardBonus?: ResourceSetProps;
}

export class Tactic extends BaseCard {
	override readonly type = 'tactic';
	readonly discardBonus: ResourceSet;

	constructor(id: string, { discardBonus, ...base }: TacticData, locale: Locale) {
		super(id, base, locale);
		this.discardBonus = new ResourceSet(discardBonus ?? {});
	}
}

export interface AssetData extends CardData {
	hidden?: boolean;
}

export class Asset extends BaseCard {
	override readonly type = 'asset';
	private readonly _hidden: boolean;

	constructor(id: string, { hidden = false, ...base }: AssetData, locale: Locale) {
		super(id, base, locale);
		this._hidden = hidden;
	}

	override get hidden(): boolean {
		return this._hidden;
	}
}

export type LawData = CardData;

export class Law extends BaseCard {
	override readonly type = 'law';
}

export type HouseData = CardData;

export class House extends BaseCard {
	override readonly type = 'house';

	override get hidden(): boolean {
		return false;
	}

	override get permanent(): boolean {
		return true;
	}
}

export type Card = Common | Event | Crisis | Office | Goal | Tactic | Asset | Law | House;

/** The card types dealt from the fate deck, which uses tarot-sized cards. */
export const fateCardTypes = ['crisis', 'event'] as const;

export type FateCardType = (typeof fateCardTypes)[number];

const fateCardTypeSet: ReadonlySet<CardType> = new Set(fateCardTypes);

export function isFateCardType(type: CardType): type is FateCardType {
	return fateCardTypeSet.has(type);
}

export function isFateCard(card: Card): card is Event | Crisis {
	return isFateCardType(card.type);
}
