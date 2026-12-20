import { getCardBackgroundName, type CardBackgroundName } from '#lib/cardattributes';
import type { CapabilityType } from '#lib/models/capabilities';
import type { CardCapability } from '#lib/models/cardcapabilities';
import type { Card, CardType } from '#lib/models/cards';
import type { CrisisBag, CrisisTokenId } from '#lib/models/crisis-tokens';
import { kingdomStatTypes, type KingdomStatType } from '#lib/models/kingdomstats';
import { officeTypes } from '#lib/models/offices';
import type { ResourceType } from '#lib/models/resources';
import type { ProductionState } from './production';

/** Resources owned by a player (the generic `any` resource has no tokens). */
export const playerResourceTypes = [
	'power',
	'gold',
	'strength',
	'faith',
	'intrigue',
	'favour',
	'prestige',
	'infamy'
] as const satisfies ReadonlyArray<ResourceType>;

export type PlayerResourceType = (typeof playerResourceTypes)[number];

export type PlayerResources = Record<PlayerResourceType, number>;

/** Resources a player contributes to a crisis while planning, keeping only the amounts entered. */
export type PlayerContribution = Partial<Record<PlayerResourceType, number>>;

export type KingdomStats = Record<KingdomStatType, number>;

export const kingdomStatMin = 1;
export const kingdomStatMax = 5;
export const kingdomStatNeutral = 3;

/** The player counts a new game can be started with. */
export const minPlayers = 4;
export const maxPlayers = 16;

/** Players per kingdom, which also sets how many kingdoms a game has. */
export const playersPerKingdom = 4;

export function emptyKingdomStats(): KingdomStats {
	const stats = {} as KingdomStats;
	for (const type of kingdomStatTypes) {
		stats[type] = kingdomStatNeutral;
	}
	return stats;
}

export const simulatorDragMime = 'application/x-kings-council-simulator';

/** Set alongside `simulatorDragMime` so panels can recognise office drags while over them. */
export const officeDragMime = 'application/x-kings-council-office';

/** Set when dragging a player, so kingdoms can adopt it while it hovers over them. */
export const playerDragMime = 'application/x-kings-council-player';

/** Set when dragging a capability in the plan modal. */
export const planDragMime = 'application/x-kings-council-plan';

/** Set when dragging a player within the turn order. */
export const turnOrderDragMime = 'application/x-kings-council-turn-order';

/** The two lists of a player's plan, holding the planned capabilities of each type. */
export type PlanListId = 'actions' | 'secrets';

/** The list of the plan that accepts capabilities of a type, if they can be planned. */
export function planListOf(type: CapabilityType): PlanListId | null {
	switch (type) {
		case 'action':
			return 'actions';
		case 'secret':
			return 'secrets';
		default:
			return null;
	}
}

export interface PlanDragPayload {
	playerId: string;
	key: string;
	list: PlanListId;
}

/** A capability that can be planned, from one of the player's cards or a common card. */
export interface PlannableCapability {
	key: string;
	cardCapability: CardCapability;
}

/** The ordered capabilities of a player's plan, as they are shown and stored. */
export interface PlayerPlanView {
	/** Every indication of the player, which is always planned and cannot be moved. */
	indications: Array<PlannableCapability>;
	actions: Array<PlannableCapability>;
	secrets: Array<PlannableCapability>;
	confirmed: boolean;
}

/** How the plan of a player is persisted: the order of both lists, whether it is confirmed, and its inputs. */
export interface PlayerPlan {
	actions: Array<string>;
	secrets: Array<string>;
	confirmed: boolean;
	/** Values typed into the `{input …}` fields of the plan's capabilities, by input path. */
	inputs: Record<string, string>;
}

/** A card in play, identified by its catalog card and a per-instance id. */
export interface CardRef {
	uid: string;
	cardId: string;
}

/** A law in the law row, with its fixed slot until the row is renewed. */
export interface LawRef extends CardRef {
	/** Position in the row, from 0 (leftmost) to row size - 1 (rightmost). */
	slot: number;
}

/**
 * A face-down pile: one per card type, except goals, which split between collective and
 * personal objectives. Visible and hidden assets share a single pile.
 */
export const deckIds = [
	'common',
	'office',
	'collective-goal',
	'personal-goal',
	'event',
	'crisis',
	'law',
	'tactic',
	'asset',
	'house'
] as const;

export type DeckId = (typeof deckIds)[number];

/**
 * Decks rendered in the decks bar. Common actions are reference cards, offices live in
 * kingdoms, and crisis and event cards are dealt to each kingdom's fate deck.
 */
export const deckIdsInPlay = deckIds.filter(
	(deckId) =>
		deckId !== 'common' && deckId !== 'office' && deckId !== 'crisis' && deckId !== 'event'
);

/** Identifies the independent players panel when it acts as a kingdom. */
export const independentKingdomId = '__independents__';

/** A place where cards can live. Decks are face-down, the rest are face-up. */
export type Zone =
	| { kind: 'hand'; playerId: string }
	| { kind: 'laws' }
	| { kind: 'market' }
	| { kind: 'deck'; deckId: DeckId }
	| { kind: 'discard'; deckId: DeckId }
	| { kind: 'kingdom-cards'; kingdomId: string }
	| { kind: 'kingdom-offices'; kingdomId: string }
	| { kind: 'player-offices'; playerId: string };

/** The deck a card belongs to when it is face down. */
export function deckIdOf(card: Card): DeckId {
	if (card.type === 'asset') return 'asset';
	if (card.type === 'goal') return `${card.goalType}-goal`;
	return card.type;
}

/** The order in which cards in play are grouped when rendered. */
const cardDisplayOrder = [
	'house',
	'collective-goal',
	'personal-goal',
	'office',
	'hidden-asset',
	'asset',
	'tactic'
] as const satisfies ReadonlyArray<CardBackgroundName>;

const cardRanks = new Map<CardBackgroundName, number>(
	cardDisplayOrder.map((name, index) => [name, index] as const)
);

const officeRanks = new Map<string, number>(officeTypes.map((type, index) => [type, index]));

/** Cards outside the listed groups, such as laws or events, are grouped last. */
function cardOrder(card: Card): number {
	return cardRanks.get(getCardBackgroundName(card)) ?? cardDisplayOrder.length;
}

/**
 * Sorts cards into display groups, keeping offices in their canonical order
 * regardless of assignment history.
 */
export function compareCards(a: Card, b: Card): number {
	const byGroup = cardOrder(a) - cardOrder(b);
	if (byGroup !== 0) return byGroup;
	if (a.type !== 'office' || b.type !== 'office') return 0;

	const rankA = officeRanks.get(a.id) ?? Number.MAX_SAFE_INTEGER;
	const rankB = officeRanks.get(b.id) ?? Number.MAX_SAFE_INTEGER;
	return rankA - rankB;
}

/** The card type a deck holds. Split goal decks hold their base card type. */
export function deckCardType(deckId: DeckId): CardType {
	if (deckId === 'collective-goal' || deckId === 'personal-goal') return 'goal';
	return deckId;
}

/** Zones holding unassigned (kingdom) or assigned (player) offices. */
export function isOfficeZone(
	zone: Zone
): zone is Extract<Zone, { kind: 'kingdom-offices' } | { kind: 'player-offices' }> {
	return zone.kind === 'kingdom-offices' || zone.kind === 'player-offices';
}

export interface DragPayload {
	source: Zone;
	uid?: string;
}

export interface PlayerDragPayload {
	playerId: string;
}

/** State of the turn resolution, which presents the planned capabilities one at a time. */
export interface ResolutionState {
	/** Whether the turn is being resolved. */
	active: boolean;
	/** Position of the presented capability within the turn. */
	index: number;
	/** Acquisition indexes whose asset bids have already been resolved this market phase. */
	resolvedAssetBids?: Array<number>;
}

/** One acquisition a player plans: an asset card and the gold paid for it. */
export interface Acquisition {
	cardId: string | null;
	gold: number;
}

/** An asset bid, evaluated against the bidder's funds and the assets they hold. */
export interface AssetBidOffer {
	player: PlayerState;
	cardId: string;
	/** The gold bid, limited to what the player can pay (favour counted as gold). */
	gold: number;
	/** The gold bid minus the assets held: the value bids are compared by. */
	effective: number;
	/** Assets the player held when the bid was evaluated. */
	assets: number;
}

/** The side of a law vote a player takes. */
export type VoteSide = 'for' | 'against';

/** The resources a player spends on one side of a law vote. */
export interface LawVote {
	playerId: string;
	power: number;
	favour: number;
	side: VoteSide;
}

/** What a player commits to a vote while it is being cast. */
export type VoteAllocation = Omit<LawVote, 'playerId'>;

/** A player's vote with no resources committed yet, which defaults to favouring the law. */
export function emptyVoteAllocation(): VoteAllocation {
	return { power: 0, favour: 0, side: 'for' };
}

/** The weight a vote adds to its side: the power and favour spent on it. */
export function lawVoteWeight(vote: Pick<LawVote, 'power' | 'favour'>): number {
	return Math.max(0, vote.power) + Math.max(0, vote.favour);
}

export interface PlayerState {
	id: string;
	name: string;
	kingdomId: string | null;
	resources: PlayerResources;
	hand: Array<CardRef>;
	offices: Array<CardRef>;
	plan: PlayerPlan;
	/** Vigilance the player gives while planning, shown on their panel. */
	vigilance: number;
	/** The two acquisitions a player can declare while planning. */
	acquisitions: Array<Acquisition>;
	/** Resources the player contributes to the current crisis while planning. */
	contribution: PlayerContribution;
	/** Resources the player expects to spend on this turn's plan, shown as a superindex. */
	plannedSpend: PlayerContribution;
	/** What the player actually paid for each kingdom's crisis, keyed by kingdom id. */
	crisisPayments: Record<string, PlayerContribution>;
}

/** A token drawn from a kingdom's bag to set the difficulty of its crisis. */
export interface DrawnCrisisToken {
	id: CrisisTokenId;
	/** Danger this token added to the crisis, as it stood when it was drawn. */
	danger: number;
}

/** The difficulty fixed for a crisis when it is revealed, so later changes do not alter it. */
export interface CrisisDifficulty {
	/** Card instance of the crisis the difficulty was computed for. */
	cardUid: string;
	/** Difficulty summed from the tokens drawn for the crisis. */
	value: number;
	/** Tokens drawn from the bag for the crisis, which stay out of it until the turn advances. */
	tokens: Array<DrawnCrisisToken>;
}

export interface KingdomState {
	id: string;
	name: string;
	stats: KingdomStats;
	/** Crisis defence accumulated during the turn, cleared when the turn is reset. */
	crisisDefense: number;
	/** Whether the kingdom's crisis contributions have been paid this turn. */
	crisisPaid: boolean;
	/** Difficulty of the kingdom's crisis, fixed when it was revealed. */
	crisisDifficulty: CrisisDifficulty | null;
	/** The kingdom's crisis token bag, from which the difficulty of its crises is drawn. */
	crisisBag: CrisisBag;
	/** Crises the kingdom has resolved, which sets the composition of its bag. */
	crisesResolved: number;
	/** Any card attached to the kingdom, including its unassigned offices. */
	cards: Array<CardRef>;
	/** The kingdom's face-down fate deck, holding its crisis and event cards. */
	fateDeck: Array<CardRef>;
}

export interface SerializedPlayer {
	id: string;
	name: string;
	kingdomId: string | null;
	resources: Partial<PlayerResources>;
	hand: Array<string>;
	offices?: Array<string>;
	plan?: Partial<PlayerPlan>;
	vigilance?: number;
	acquisitions?: Array<{ cardId?: string | null; gold?: number }>;
	contribution?: PlayerContribution;
	plannedSpend?: PlayerContribution;
	crisisPayments?: Record<string, PlayerContribution>;
}

export interface SerializedKingdom {
	id: string;
	name: string;
	stats: KingdomStats;
	crisisDefense?: number;
	crisisPaid?: boolean;
	/** Difficulty fixed for the kingdom's crisis, identified by card id. */
	crisisDifficulty?: {
		cardId: string;
		value: number;
		tokens?: Array<{ id: string; danger?: number }>;
	};
	/** Tokens in the kingdom's crisis bag. */
	crisisBag?: CrisisBag;
	/** Crises the kingdom has resolved, which sets the composition of its bag. */
	crisesResolved?: number;
	cards?: Array<string>;
	/** Card ids in the kingdom's fate deck. */
	fate?: Array<string>;
}

export interface SimulatorSnapshot {
	version: number;
	/** Current game turn, from which the danger value is derived. */
	turn?: number;
	players: Array<SerializedPlayer>;
	kingdoms: Array<SerializedKingdom>;
	laws: Array<string>;
	/** Row slot of each law in `laws`. Older snapshots omit it and receive sequential slots. */
	lawSlots?: Array<number>;
	market: Array<string>;
	decks: Record<DeckId, Array<string>>;
	discards: Record<DeckId, Array<string>>;
	/** Player ids in the order in which they confirmed their plans. */
	turnOrder?: Array<string>;
	/** Turn resolution in progress, so that the turn is presented where it was left. */
	resolution?: Partial<ResolutionState>;
	/** Production phase scratch state, kept while the production steps are resolved. */
	production?: Partial<ProductionState>;
}

export function zoneKey(zone: Zone): string {
	switch (zone.kind) {
		case 'hand':
			return `hand:${zone.playerId}`;
		case 'laws':
		case 'market':
			return zone.kind;
		case 'deck':
		case 'discard':
			return `${zone.kind}:${zone.deckId}`;
		case 'kingdom-cards':
			return `kingdom-cards:${zone.kingdomId}`;
		case 'kingdom-offices':
			return `kingdom-offices:${zone.kingdomId}`;
		case 'player-offices':
			return `player-offices:${zone.playerId}`;
	}
}
