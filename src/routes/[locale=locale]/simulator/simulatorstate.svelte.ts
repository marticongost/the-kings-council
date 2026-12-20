import { cardsCatalog } from '#lib/data/catalog';
import { fallbackLocale, type Locale } from '#lib/i18n/locales';
import {
	assetSlots,
	assetsOverLimit,
	bidEffectiveness,
	canAcquireAsset,
	type AssetSlots
} from '#lib/models/assetcaps';
import { ConcreteCapability, type CapabilityType } from '#lib/models/capabilities';
import { CardCapability } from '#lib/models/cardcapabilities';
import { type Card, type Crisis, type CardType } from '#lib/models/cards';
import { maxTurn, minTurn } from '#lib/models/turns';
import { lawExpirationSlotCount, lawRowSize } from '#lib/models/lawrow';
import { getKingdomStat, kingdomStatTypes, type KingdomStatType } from '#lib/models/kingdomstats';
import { officeTypes, type OfficeType } from '#lib/models/offices';
import { getResource } from '#lib/models/resources';
import type { ResourceSpec } from '#lib/models/resourcesets';
import { SvelteMap, SvelteSet } from 'svelte/reactivity';
import {
	changeCrisisBag,
	crisisBagForCrisis,
	drawFromCrisisBag,
	getCrisisToken,
	initialCrisisBagCounts,
	isCrisisTokenId,
	maxCrises,
	returnToCrisisBag,
	type CrisisBag,
	type CrisisToken
} from '#lib/models/crisis-tokens';
import { crisisContributionResources } from './crisiscontributions';
import { crisisDifficultyFromDangers, crisisTokenDanger } from './crisisdifficulty';
import {
	emptyProductionState,
	independentProductionResourceCount,
	independentProductionResourceTypes,
	kingdomProduction,
	productionKey,
	productionOffice,
	type ProductionDistribution,
	type ProductionResourceType,
	type ProductionState
} from './production';
import {
	deckIdForType,
	isOfficeTypeKey,
	matchesType,
	officeCardId,
	typeLabel,
	type ConcreteTypeKey
} from './keyboardnav';
import {
	deckCardType,
	deckIdOf,
	deckIds,
	emptyKingdomStats,
	isOfficeZone,
	kingdomStatMax,
	kingdomStatMin,
	kingdomStatNeutral,
	lawVoteWeight,
	maxPlayers,
	minPlayers,
	playerResourceTypes,
	playersPerKingdom,
	planListOf,
	zoneKey,
	type Acquisition,
	type AssetBidOffer,
	type CardRef,
	type CrisisDifficulty,
	type DrawnCrisisToken,
	type DeckId,
	type KingdomState,
	type LawRef,
	type LawVote,
	type PlanListId,
	type PlayerPlan,
	type PlayerPlanView,
	type PlayerContribution,
	type PlayerResourceType,
	type PlayerResources,
	type PlayerState,
	type PlannableCapability,
	type ResolutionState,
	type SimulatorSnapshot,
	type Zone
} from './types';

export const simulatorStorageKey = 'the-kings-council:simulator:v1';

const snapshotVersion = 12;

/** Snapshot version in which the crisis bag became per crisis instead of per turn. */
const crisisBagVersion = 11;

/** Snapshot version in which the crisis token set last changed. */
const crisisTokensVersion = 9;

/** Oldest snapshot version that can still be migrated to the current schema. */
const oldestSnapshotVersion = 1;

/** How many steps the undo history keeps. */
const maxHistoryEntries = 50;

/** A copy of every mutable part of the game state, as kept by the undo history. */
interface GameStateCopy {
	players: Array<PlayerState>;
	kingdoms: Array<KingdomState>;
	laws: Array<LawRef>;
	market: Array<CardRef>;
	decks: Record<DeckId, Array<CardRef>>;
	discards: Record<DeckId, Array<CardRef>>;
	turn: number;
	turnOrder: Array<string>;
	resolution: ResolutionState;
	production: ProductionState;
}

/** One undoable step: the state as it was before the change, and what the change was. */
interface HistoryEntry {
	description: string;
	state: GameStateCopy;
}

/**
 * Copies the whole game state, including the uids of the card instances, so that a change
 * can be reverted without disturbing the selection or the cards the history itself holds.
 */
function copyProduction(production: ProductionState): ProductionState {
	return {
		distributions: Object.fromEntries(
			Object.entries(production.distributions).map(([key, distribution]) => [
				key,
				{
					extras: [...distribution.extras],
					privilege: distribution.privilege,
					applied: distribution.applied
				}
			])
		),
		independent: Object.fromEntries(
			Object.entries(production.independent).map(([playerId, resources]) => [
				playerId,
				[...resources]
			])
		),
		independentApplied: production.independentApplied
	};
}

function copyGameState(state: GameStateCopy): GameStateCopy {
	const copyRefs = (refs: ReadonlyArray<CardRef>) =>
		refs.map((ref) => ({ uid: ref.uid, cardId: ref.cardId }));
	const copyLawRefs = (refs: ReadonlyArray<LawRef>) =>
		refs.map((ref) => ({ uid: ref.uid, cardId: ref.cardId, slot: ref.slot }));
	const copyDecks = (decks: Readonly<Record<DeckId, Array<CardRef>>>) => {
		const copy = {} as Record<DeckId, Array<CardRef>>;
		for (const deckId of deckIds) copy[deckId] = copyRefs(decks[deckId]);
		return copy;
	};

	return {
		players: state.players.map((player) => ({
			id: player.id,
			name: player.name,
			kingdomId: player.kingdomId,
			resources: { ...player.resources },
			hand: copyRefs(player.hand),
			offices: copyRefs(player.offices),
			plan: {
				actions: [...player.plan.actions],
				secrets: [...player.plan.secrets],
				confirmed: player.plan.confirmed,
				inputs: { ...player.plan.inputs }
			},
			vigilance: player.vigilance,
			acquisitions: player.acquisitions.map((acquisition) => ({ ...acquisition })),
			contribution: { ...player.contribution },
			plannedSpend: { ...player.plannedSpend },
			crisisPayments: Object.fromEntries(
				Object.entries(player.crisisPayments).map(([kingdomId, payment]) => [
					kingdomId,
					{ ...payment }
				])
			)
		})),
		kingdoms: state.kingdoms.map((kingdom) => ({
			id: kingdom.id,
			name: kingdom.name,
			stats: { ...kingdom.stats },
			crisisDefense: kingdom.crisisDefense,
			crisisPaid: kingdom.crisisPaid,
			crisisDifficulty: kingdom.crisisDifficulty
				? {
						...kingdom.crisisDifficulty,
						tokens: kingdom.crisisDifficulty.tokens.map((token) => ({ ...token }))
					}
				: null,
			crisisBag: { ...kingdom.crisisBag },
			crisesResolved: kingdom.crisesResolved,
			cards: copyRefs(kingdom.cards),
			fateDeck: copyRefs(kingdom.fateDeck)
		})),
		laws: copyLawRefs(state.laws),
		market: copyRefs(state.market),
		decks: copyDecks(state.decks),
		discards: copyDecks(state.discards),
		turn: state.turn,
		turnOrder: [...state.turnOrder],
		resolution: { ...state.resolution },
		production: copyProduction(state.production)
	};
}

/** Whether two copies of the game state hold the same values. */
function sameGameState(a: GameStateCopy, b: GameStateCopy): boolean {
	return JSON.stringify(a) === JSON.stringify(b);
}

let uidCounter = 0;

function makeUid(): string {
	if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
		return crypto.randomUUID();
	}
	uidCounter += 1;
	return `sim-${Date.now().toString(36)}-${uidCounter}`;
}

function emptyDeckRecord<T>(factory: (deckId: DeckId) => T): Record<DeckId, T> {
	const record = {} as Record<DeckId, T>;
	for (const deckId of deckIds) {
		record[deckId] = factory(deckId);
	}
	return record;
}

function emptyResources(): PlayerResources {
	const resources = {} as PlayerResources;
	for (const type of playerResourceTypes) {
		resources[type] = 0;
	}
	return resources;
}

/** New players start with three tokens of each resource type except favour and infamy. */
const startingResourceCount = 3;

function startingResources(): PlayerResources {
	const resources = emptyResources();
	for (const type of playerResourceTypes) {
		resources[type] = type === 'favour' || type === 'infamy' ? 0 : startingResourceCount;
	}
	return resources;
}

/** Tactic cards a new player is dealt. */
const startingTacticCount = 3;

/**
 * Crisis and event cards dealt to the fate deck of each new kingdom: one crisis card per
 * crisis a kingdom faces, and as many event cards.
 */
const fateCardsPerType = maxCrises;

/** Cards that live in a kingdom's fate deck instead of the shared piles. */
function isFateCard(card: Card): boolean {
	return card.type === 'crisis' || card.type === 'event';
}

/** Capabilities that players can plan: the ones that are played or kept in hand. */
const plannableCapabilityTypes = new Set(['action', 'secret', 'indication']);

/**
 * The fixed amount of a resource cost. Placeholders, such as the kingdom stat friction,
 * are ignored, as their value depends on the kingdom when the cost is paid.
 */
function fixedCost(amount: ResourceSpec): number {
	if (typeof amount === 'number') return Math.max(0, amount);

	const terms = amount.replace(/\{[^}]*\}/g, '0').match(/[+-]?\s*\d+(?:\.\d+)?/g) ?? [];
	const total = terms.reduce((sum, term) => sum + Number(term.replace(/\s+/g, '')), 0);
	return Number.isFinite(total) ? Math.max(0, total) : 0;
}

/** The resources a planned capability reserves from its player, ignoring kingdom stat friction. */
function capabilityCost(capability: PlannableCapability): PlayerContribution {
	const cost: PlayerContribution = {};
	const concrete = capability.cardCapability.capability;
	if (!(concrete instanceof ConcreteCapability)) return cost;

	for (const resource of playerResourceTypes) {
		const amount = fixedCost(concrete.cost[resource]);
		if (amount) cost[resource] = amount;
	}
	return cost;
}

function emptyPlan(): PlayerPlan {
	return { actions: [], secrets: [], confirmed: false, inputs: {} };
}

/** The two acquisition slots a player fills while planning. */
function emptyAcquisitions(): Array<Acquisition> {
	return [
		{ cardId: null, gold: 0 },
		{ cardId: null, gold: 0 }
	];
}

function normalizeAcquisitions(value: unknown): Array<Acquisition> {
	const entries = Array.isArray(value) ? value : [];
	return emptyAcquisitions().map((fallback, index) => {
		const record = asObject(entries[index]);
		return {
			cardId: typeof record?.cardId === 'string' ? record.cardId : fallback.cardId,
			gold: Math.max(0, Math.round(asNumber(record?.gold, fallback.gold)))
		};
	});
}

function normalizeContribution(value: unknown): PlayerContribution {
	const record = asObject(value);
	const contribution: PlayerContribution = {};
	if (!record) return contribution;

	for (const resource of playerResourceTypes) {
		const amount = Math.max(0, Math.round(asNumber(record[resource], 0)));
		if (amount) contribution[resource] = amount;
	}
	return contribution;
}

function normalizeCrisisPayments(value: unknown): Record<string, PlayerContribution> {
	const record = asObject(value);
	const payments: Record<string, PlayerContribution> = {};
	if (!record) return payments;

	for (const [kingdomId, raw] of Object.entries(record)) {
		payments[kingdomId] = normalizeContribution(raw);
	}
	return payments;
}

/** Removes repeated entries, keeping the first occurrence of each. */
function uniqueStrings(values: unknown): Array<string> {
	if (!Array.isArray(values)) return [];
	const unique: Array<string> = [];
	for (const value of values) {
		if (typeof value === 'string' && !unique.includes(value)) unique.push(value);
	}
	return unique;
}

/** Removes repeated entries, keeping the first occurrence of each non-negative integer. */
function uniqueNumbers(values: unknown): Array<number> {
	if (!Array.isArray(values)) return [];
	const unique: Array<number> = [];
	for (const value of values) {
		const number = asNumber(value, Number.NaN);
		if (Number.isInteger(number) && number >= 0 && !unique.includes(number)) {
			unique.push(number);
		}
	}
	return unique;
}

function normalizeInputs(value: unknown): Record<string, string> {
	const record = asObject(value);
	const inputs: Record<string, string> = {};
	if (!record) return inputs;
	for (const [key, raw] of Object.entries(record)) {
		if (typeof raw === 'string') inputs[key] = raw;
	}
	return inputs;
}

function normalizePlan(value: unknown): PlayerPlan {
	const record = asObject(value);
	// Plans used to split every capability between an available and a planned list, so the
	// keys of that list seed both new lists, each keeping the capabilities of its type.
	const legacy = uniqueStrings(record?.planned);
	const list = (key: PlanListId) =>
		record?.[key] === undefined ? [...legacy] : uniqueStrings(record[key]);
	return {
		actions: list('actions'),
		secrets: list('secrets'),
		confirmed: record?.confirmed === true,
		inputs: normalizeInputs(record?.inputs)
	};
}

function clamp(value: number, min: number, max: number): number {
	return Math.min(max, Math.max(min, Math.round(value)));
}

function asObject(value: unknown): Record<string, unknown> | null {
	return value !== null && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: null;
}

function asNumber(value: unknown, fallback: number): number {
	const parsed = typeof value === 'number' ? value : Number(value);
	return Number.isFinite(parsed) ? parsed : fallback;
}

function shuffle<T>(items: Array<T>): void {
	for (let index = items.length - 1; index > 0; index -= 1) {
		const swapIndex = Math.floor(Math.random() * (index + 1));
		[items[index], items[swapIndex]] = [items[swapIndex], items[index]];
	}
}

/**
 * Visible and hidden assets share a deck, so acquiring one of them takes the first
 * matching card from that deck rather than whichever card happens to be on top.
 */
function acquisitionFilter(type: ConcreteTypeKey): ((card: Card) => boolean) | undefined {
	return type === 'v' || type === 'h' ? (card) => matchesType(card, type) : undefined;
}

/** Names an amount of things, e.g. "1 carta" or "3 cartes". */
function countOf(count: number, singular: string, plural: string): string {
	return `${count} ${count === 1 ? singular : plural}`;
}

function normalizeRefs(
	value: unknown,
	locale: Locale,
	expectedType?: CardType,
	accepts?: (card: Card) => boolean
): Array<CardRef> {
	if (!Array.isArray(value)) return [];

	const refs: Array<CardRef> = [];
	for (const cardId of value) {
		if (typeof cardId !== 'string') continue;
		const card = cardsCatalog.byId(cardId, locale);
		if (!card || (expectedType && card.type !== expectedType) || (accepts && !accepts(card))) {
			continue;
		}
		refs.push({ uid: makeUid(), cardId: card.id });
	}
	return refs;
}

/** Restores law cards together with their row slots, assigning sequential slots if missing. */
function normalizeLawRefs(value: unknown, slots: unknown, locale: Locale): Array<LawRef> {
	const refs = normalizeRefs(value, locale, 'law');
	const rawSlots = Array.isArray(slots) ? slots : [];
	const used: Array<number> = [];
	const laws = refs.map((ref, index) => {
		let slot = Math.max(0, Math.floor(asNumber(rawSlots[index], index)));
		while (used.includes(slot)) slot += 1;
		used.push(slot);
		return { uid: ref.uid, cardId: ref.cardId, slot };
	});
	return laws.sort((a, b) => a.slot - b.slot);
}

/** Builds one pile per deck, merging the split asset piles of older snapshots. */
function normalizeDeckRefs(value: unknown, locale: Locale): Record<DeckId, Array<CardRef>> {
	const record = asObject(value);
	const decks = emptyDeckRecord(() => [] as Array<CardRef>);

	for (const deckId of deckIds) {
		decks[deckId] = normalizeRefs(
			record?.[deckId],
			locale,
			deckCardType(deckId),
			(card) => deckIdOf(card) === deckId
		);
	}

	// Snapshots before version 10 kept visible and hidden assets in separate piles.
	const hasSplitAssetPiles = ['visible-asset', 'hidden-asset'].some((deckId) =>
		Array.isArray(record?.[deckId])
	);
	for (const legacyDeckId of ['visible-asset', 'hidden-asset']) {
		decks.asset.push(...normalizeRefs(record?.[legacyDeckId], locale, 'asset'));
	}
	// The merged pile would otherwise hold one visibility on top of the other.
	if (hasSplitAssetPiles) shuffle(decks.asset);

	// Snapshot versions before 3 kept collective and personal goals in the same pile.
	const hasSplitGoalPiles =
		Array.isArray(record?.['collective-goal']) || Array.isArray(record?.['personal-goal']);
	if (!hasSplitGoalPiles && Array.isArray(record?.goal)) {
		for (const ref of normalizeRefs(record.goal, locale, 'goal')) {
			const card = cardsCatalog.byId(ref.cardId, locale);
			if (card) decks[deckIdOf(card)].push(ref);
		}
	}

	return decks;
}

function normalizeStats(value: unknown): KingdomState['stats'] {
	const record = asObject(value);
	const stats = emptyKingdomStats();
	for (const type of kingdomStatTypes) {
		stats[type] = clamp(
			asNumber(record?.[type], kingdomStatNeutral),
			kingdomStatMin,
			kingdomStatMax
		);
	}
	return stats;
}

function normalizeCrisisDefense(value: unknown): number {
	return clamp(asNumber(value, 0), 0, Number.POSITIVE_INFINITY);
}

function normalizeCrisisDifficulty(
	value: unknown
): { cardId: string; value: number; tokens: Array<DrawnCrisisToken> } | null {
	const record = asObject(value);
	if (!record || typeof record.cardId !== 'string') return null;

	const difficulty = record.value;
	if (typeof difficulty !== 'number' || !Number.isFinite(difficulty)) return null;

	return {
		cardId: record.cardId,
		value: difficulty,
		tokens: normalizeDrawnTokens(record.tokens)
	};
}

/** Reads the tokens drawn for a crisis, skipping the ones that are no longer known. */
function normalizeDrawnTokens(value: unknown): Array<DrawnCrisisToken> {
	const tokens: Array<DrawnCrisisToken> = [];
	for (const raw of Array.isArray(value) ? value : []) {
		const record = asObject(raw);
		const id = record?.id;
		if (typeof id !== 'string' || !isCrisisTokenId(id)) continue;
		tokens.push({ id, danger: Math.round(asNumber(record?.danger, 0)) });
	}
	return tokens;
}

/** Tokens of older snapshots, and the token each of them became, if any, in the current set. */
const legacyCrisisTokenIds: Record<string, string | undefined> = {
	luck: 'challenge',
	fortune: 'challenge',
	doom: 'danger3'
};

/** Reads a kingdom's crisis bag, or null when the snapshot has none (older versions). */
function normalizeCrisisBag(value: unknown, legacy = false): CrisisBag | null {
	const record = asObject(value);
	if (!record) return null;

	const bag: CrisisBag = {};
	for (const [storedId, count] of Object.entries(record)) {
		const id = legacy ? (legacyCrisisTokenIds[storedId] ?? storedId) : storedId;
		if (!isCrisisTokenId(id)) continue;
		const tokens = Math.round(asNumber(count, 0));
		if (tokens > 0) bag[id] = tokens;
	}
	return bag;
}

function normalizeResolution(value: unknown): ResolutionState {
	const record = asObject(value);
	return {
		active: record?.active === true,
		index: clamp(asNumber(record?.index, 0), 0, Number.POSITIVE_INFINITY),
		resolvedAssetBids: uniqueNumbers(record?.resolvedAssetBids)
	};
}

function normalizeProduction(value: unknown): ProductionState {
	const record = asObject(value);
	const state = emptyProductionState();

	const distributions = asObject(record?.distributions);
	if (distributions) {
		for (const [key, raw] of Object.entries(distributions)) {
			const distribution = asObject(raw);
			if (!distribution) continue;
			state.distributions[key] = {
				extras: uniqueStrings(distribution.extras),
				privilege: distribution.privilege === true,
				applied: distribution.applied === true
			};
		}
	}

	const independent = asObject(record?.independent);
	if (independent) {
		for (const [playerId, raw] of Object.entries(independent)) {
			const resources = (Array.isArray(raw) ? raw : [])
				.filter(
					(resource): resource is ProductionResourceType =>
						typeof resource === 'string' &&
						(independentProductionResourceTypes as ReadonlyArray<string>).includes(resource)
				)
				.slice(0, independentProductionResourceCount);
			if (resources.length > 0) state.independent[playerId] = resources;
		}
	}
	state.independentApplied = record?.independentApplied === true;
	return state;
}

function normalizeResources(value: unknown): PlayerResources {
	const record = asObject(value);
	const resources = emptyResources();
	for (const type of playerResourceTypes) {
		resources[type] = Math.max(0, Math.round(asNumber(record?.[type], 0)));
	}
	return resources;
}

function uniqueId(candidate: unknown, used: Set<string>): string {
	if (typeof candidate === 'string' && candidate && !used.has(candidate)) {
		used.add(candidate);
		return candidate;
	}
	const id = makeUid();
	used.add(id);
	return id;
}

/** Names handed out to new players, in order, before falling back to numbered names. */
const defaultPlayerNames: ReadonlyArray<string> = [
	'Oriol',
	'Jordi',
	'Marc',
	'Dària',
	'Jan',
	'Marina',
	'Gerard',
	'Martí',
	'Sara',
	'Piqui',
	'Marta',
	'Joan',
	'Vero',
	'Kampde',
	'Rebeca',
	'Nil',
	'Ali'
];

function nextPlayerName(players: ReadonlyArray<PlayerState>, locale: Locale): string {
	const used = new Set(players.map((player) => player.name));
	const available = defaultPlayerNames.find((name) => !used.has(name));
	if (available) return available;

	const prefix = locale === 'ca' ? 'Jugador' : 'Player';
	const otherPrefix = locale === 'ca' ? 'Player' : 'Jugador';
	let index = 1;
	while (used.has(`${prefix} ${index}`) || used.has(`${otherPrefix} ${index}`)) {
		index += 1;
	}
	return `${prefix} ${index}`;
}

/** Names handed out to new kingdoms, in order, before falling back to numbered names. */
const defaultKingdomNames: ReadonlyArray<string> = [
	'Rostrad',
	'Velaria',
	'Zarmul',
	'Bergen',
	'Garlan',
	'Thul',
	'Moldara',
	'Elkengrad',
	'Dunhal',
	'Kelethor'
];

function nextKingdomName(kingdoms: ReadonlyArray<KingdomState>, locale: Locale): string {
	const used = new Set(kingdoms.map((kingdom) => kingdom.name));
	const available = defaultKingdomNames.find((name) => !used.has(name));
	if (available) return available;

	const prefix = locale === 'ca' ? 'Regne' : 'Kingdom';
	const otherPrefix = locale === 'ca' ? 'Kingdom' : 'Regne';
	let index = 1;
	while (used.has(`${prefix} ${index}`) || used.has(`${otherPrefix} ${index}`)) {
		index += 1;
	}
	return `${prefix} ${index}`;
}

/** Every player owns one capability card of each common action, cached per locale. */
const commonCapabilitiesByLocale = new SvelteMap<Locale, ReadonlyArray<CardCapability>>();

function commonCapabilities(locale: Locale): ReadonlyArray<CardCapability> {
	let capabilities = commonCapabilitiesByLocale.get(locale);
	if (!capabilities) {
		capabilities = cardsCatalog
			.all(locale)
			.filter((card) => card.type === 'common')
			.flatMap((card) =>
				card.capabilities.map((capability, index) => new CardCapability(card, capability, index))
			);
		commonCapabilitiesByLocale.set(locale, capabilities);
	}
	return capabilities;
}

/** One office card of each available office, in a stable order. */
function createOfficeRefs(locale: Locale): Array<CardRef> {
	const refs: Array<CardRef> = [];
	for (const type of officeTypes) {
		const card = cardsCatalog.byId(type, locale);
		if (card?.type === 'office') refs.push({ uid: makeUid(), cardId: card.id });
	}
	return refs;
}

/**
 * State of the playtesting sandbox. Card instances only live in memory; snapshots
 * persist card ids, and references are rebuilt (with fresh uids) when loading.
 */
export class SimulatorState {
	private readonly getLocale: () => Locale;
	ready = $state(false);
	players = $state<Array<PlayerState>>([]);
	kingdoms = $state<Array<KingdomState>>([]);
	laws = $state<Array<LawRef>>([]);
	market = $state<Array<CardRef>>([]);
	decks = $state<Record<DeckId, Array<CardRef>>>(emptyDeckRecord(() => []));
	discards = $state<Record<DeckId, Array<CardRef>>>(emptyDeckRecord(() => []));
	/** Current game turn. */
	turn = $state(minTurn);
	/** Every player, in turn order. Everyone is listed, dimmed until they confirm their plan. */
	turnOrder = $state<Array<string>>([]);
	/** The turn resolution, which presents the planned capabilities while the turn is being played. */
	resolution = $state<ResolutionState>({ active: false, index: 0 });
	/** Scratch state of the production phase, kept while its steps are being resolved. */
	production = $state<ProductionState>(emptyProductionState());

	/** Undo history, oldest first. Every entry keeps the state as it was before its change. */
	private history = $state.raw<Array<HistoryEntry>>([]);
	/** Steps taken back from the history, which redo can replay. */
	private redoHistory = $state.raw<Array<HistoryEntry>>([]);
	/** Step being recorded, which folds the changes made while it is open into one entry. */
	private pendingChange: { description: string; before: GameStateCopy; depth: number } | null =
		null;

	constructor(getLocale: () => Locale = () => fallbackLocale) {
		this.getLocale = getLocale;
	}

	/** Current UI locale, read reactively from the provided getter. */
	get locale(): Locale {
		return this.getLocale();
	}

	/** Picks the text of the active locale. */
	private text(ca: string, en: string): string {
		return this.locale === 'ca' ? ca : en;
	}

	get canUndo(): boolean {
		return this.history.length > 0;
	}

	get canRedo(): boolean {
		return this.redoHistory.length > 0;
	}

	/** Description of the change the next undo reverts, shown in the undo button. */
	get undoDescription(): string | null {
		return this.history.at(-1)?.description ?? null;
	}

	/** Description of the change the next redo reapplies, shown in the redo button. */
	get redoDescription(): string | null {
		return this.redoHistory.at(-1)?.description ?? null;
	}

	/**
	 * Runs a change as one undoable step with a human readable description. Changes made
	 * inside it, including nested transactions, are folded into the same step.
	 */
	transaction(description: string, change: () => void): void {
		this.beginTransaction(description);
		try {
			change();
			this.fixCrisisDifficulties();
		} finally {
			this.endTransaction();
		}
	}

	/**
	 * Opens a step that stays open until `endTransaction`, for changes made one at a time,
	 * such as editing a plan or dragging a player through the turn order.
	 */
	beginTransaction(description: string): void {
		if (this.pendingChange) {
			this.pendingChange.depth += 1;
			return;
		}

		this.pendingChange = { description, before: copyGameState(this), depth: 1 };
	}

	/** Closes the open step, recording it only when it changed the game state. */
	endTransaction(): void {
		const pending = this.pendingChange;
		if (!pending) return;

		pending.depth -= 1;
		if (pending.depth > 0) return;
		this.pendingChange = null;

		if (sameGameState(pending.before, copyGameState(this))) return;
		this.history = [
			...this.history.slice(1 - maxHistoryEntries),
			{ description: pending.description, state: pending.before }
		];
		this.redoHistory = [];
	}

	/** Drops the open step, e.g. when what it was recording no longer exists. */
	cancelTransaction(): void {
		this.pendingChange = null;
	}

	/** Reverts the last change of the game state. */
	undo(): void {
		// The step being recorded is not part of the history yet, so it cannot be reverted.
		if (this.pendingChange) return;
		const entry = this.history.at(-1);
		if (!entry) return;

		this.history = this.history.slice(0, -1);
		this.redoHistory = [
			...this.redoHistory,
			{ description: entry.description, state: copyGameState(this) }
		];
		this.applyState(entry.state);
	}

	/** Reapplies the last change that was undone. */
	redo(): void {
		if (this.pendingChange) return;
		const entry = this.redoHistory.at(-1);
		if (!entry) return;

		this.redoHistory = this.redoHistory.slice(0, -1);
		this.history = [
			...this.history,
			{ description: entry.description, state: copyGameState(this) }
		];
		this.applyState(entry.state);
	}

	private clearHistory(): void {
		this.pendingChange = null;
		this.history = [];
		this.redoHistory = [];
	}

	private applyState(state: GameStateCopy): void {
		// A fresh copy keeps the state of the history entry untouched by later changes.
		const copy = copyGameState(state);
		this.players = copy.players;
		this.kingdoms = copy.kingdoms;
		this.laws = copy.laws;
		this.market = copy.market;
		this.decks = copy.decks;
		this.discards = copy.discards;
		this.turn = copy.turn;
		this.turnOrder = copy.turnOrder;
		this.resolution = copy.resolution;
		this.production = copy.production;
	}

	load(): void {
		this.clearState();
		this.clearHistory();

		const raw =
			typeof localStorage === 'undefined' ? null : localStorage.getItem(simulatorStorageKey);
		if (raw) {
			try {
				this.restore(JSON.parse(raw) as unknown);
			} catch {
				this.clearState();
			}
		}

		this.ready = true;
	}

	persist(): void {
		if (!this.ready || typeof localStorage === 'undefined') return;
		localStorage.setItem(simulatorStorageKey, JSON.stringify(this.toSnapshot()));
	}

	/** Resets the game to its initial state, wiping the undo history along with it. */
	clear(): void {
		this.clearState();
		this.clearHistory();
		this.persist();
	}

	/**
	 * Starts a new game of the given size, wiping the previous game and the undo history.
	 * Every full group of four players gets a kingdom, players are spread evenly between
	 * them, and each kingdom is set up with its king, offices and fate card.
	 */
	newGame(playerCount: number): void {
		const count = clamp(playerCount, minPlayers, maxPlayers);
		this.clearState();
		this.clearHistory();

		const kingdomCount = Math.floor(count / playersPerKingdom);
		const kingdomIds = Array.from({ length: kingdomCount }, () => this.addKingdom());
		for (let index = 0; index < count; index += 1) {
			this.addPlayer(kingdomIds[index % kingdomCount]);
		}

		for (const kingdom of this.kingdoms) this.setupKingdom(kingdom);

		this.refillLaws();
		this.refillMarket();
		this.clearHistory();
		this.persist();
	}

	/**
	 * Makes the first member of a kingdom its king, gives the rest a random office each,
	 * and deals the kingdom its first fate card.
	 */
	private setupKingdom(kingdom: KingdomState): void {
		const [king, ...subjects] = this.membersOf(kingdom.id);
		if (king) this.assignOffice(kingdom, king, officeCardId('K'));

		const offices = kingdom.cards.filter((ref) => this.cardOf(ref)?.type === 'office');
		shuffle(offices);
		for (const [index, subject] of subjects.entries()) {
			const office = offices[index];
			if (office) this.assignOffice(kingdom, subject, office.cardId);
		}

		this.drawFateCard(kingdom.id);
	}

	/** Moves one of a kingdom's unassigned offices to one of its players. */
	private assignOffice(kingdom: KingdomState, player: PlayerState, cardId: string): void {
		const index = kingdom.cards.findIndex((ref) => ref.cardId === cardId);
		if (index < 0) return;

		const [office] = kingdom.cards.splice(index, 1);
		player.offices.push(office);
	}

	/** Empties the game state without recording it in the history. */
	private clearState(): void {
		this.players = [];
		this.kingdoms = [];
		this.laws = [];
		this.market = [];
		this.decks = this.createFullDecks();
		this.discards = emptyDeckRecord(() => []);
		this.turn = minTurn;
		this.turnOrder = [];
		this.resolution = { active: false, index: 0 };
		this.production = emptyProductionState();
	}

	setTurn(value: number): void {
		if (!Number.isFinite(value)) return;
		const turn = clamp(value, minTurn, maxTurn);
		if (turn === this.turn) return;
		this.transaction(`${this.text('Torn', 'Turn')} ${turn}`, () => this.changeTurn(turn));
	}

	/** Advances to the next turn, capped at the last turn of the game. */
	advanceTurn(): void {
		const turn = clamp(this.turn + 1, minTurn, maxTurn);
		if (turn === this.turn) return;
		this.transaction(this.text(`Avança al torn ${turn}`, `Advance to turn ${turn}`), () =>
			this.changeTurn(turn)
		);
	}

	/**
	 * Moves the game to another turn. Every kingdom takes back the tokens it drew for its
	 * crisis.
	 */
	private changeTurn(turn: number): void {
		this.turn = turn;
		for (const kingdom of this.kingdoms) this.returnCrisisTokens(kingdom);
		this.advanceLawRow();
	}

	// Players

	/**
	 * Adds a player joining a kingdom optionally, dealt the starting resources and
	 * one house, several tactic and one objective of each kind, drawn from their decks.
	 */
	addPlayer(kingdomId: string | null = null): string {
		const resolvedKingdomId =
			kingdomId && this.kingdoms.some((kingdom) => kingdom.id === kingdomId) ? kingdomId : null;
		const id = makeUid();
		const name = nextPlayerName(this.players, this.locale);
		this.transaction(this.text(`Afegeix el jugador ${name}`, `Add player ${name}`), () => {
			this.players.push({
				id,
				name,
				kingdomId: resolvedKingdomId,
				resources: startingResources(),
				hand: [
					...this.drawFromDeck('house', 1),
					...this.drawFromDeck('tactic', startingTacticCount),
					...this.drawFromDeck('collective-goal', 1),
					...this.drawFromDeck('personal-goal', 1)
				],
				offices: [],
				plan: emptyPlan(),
				vigilance: 0,
				acquisitions: emptyAcquisitions(),
				contribution: {},
				plannedSpend: {},
				crisisPayments: {}
			});
			// Every player takes part in the turn order, dimmed until they confirm their plan.
			this.turnOrder.push(id);
		});
		return id;
	}

	/**
	 * Draws up to `count` cards off a deck, reshuffling its discards first when the
	 * deck runs out so removed players' cards come back into play. When `accepts` is
	 * given, only cards it accepts are drawn, e.g. to pick a visible or hidden asset
	 * from the shared asset pile.
	 */
	private drawFromDeck(
		deckId: DeckId,
		count: number,
		accepts?: (card: Card) => boolean
	): Array<CardRef> {
		const drawn: Array<CardRef> = [];
		for (let index = 0; index < count; index += 1) {
			const ref = this.takeFromDeck(deckId, accepts);
			if (!ref) break;
			drawn.push(ref);
		}
		return drawn;
	}

	/** Takes one card off a deck, reshuffling its discards when no accepted card is left. */
	private takeFromDeck(deckId: DeckId, accepts?: (card: Card) => boolean): CardRef | undefined {
		const takeTopAccepted = (): CardRef | undefined => {
			const deck = this.decks[deckId];
			for (let index = deck.length - 1; index >= 0; index -= 1) {
				const ref = deck[index];
				const card = this.cardOf(ref);
				if (card && (!accepts || accepts(card))) return deck.splice(index, 1)[0];
			}
			return undefined;
		};

		const top = takeTopAccepted();
		if (top) return top;

		const discards = this.discards[deckId];
		if (discards.length === 0) return undefined;
		this.decks[deckId].push(...discards.splice(0));
		shuffle(this.decks[deckId]);
		return takeTopAccepted();
	}

	removePlayer(playerId: string): void {
		const index = this.players.findIndex((player) => player.id === playerId);
		if (index < 0) return;

		const player = this.players[index];
		this.transaction(
			this.text(`Elimina el jugador ${player.name}`, `Remove player ${player.name}`),
			() => {
				this.players.splice(index, 1);
				const fateDeck = player.kingdomId
					? this.kingdoms.find((kingdom) => kingdom.id === player.kingdomId)?.fateDeck
					: undefined;
				for (const ref of player.hand) {
					const card = this.cardOf(ref);
					if (!card) continue;
					if (isFateCard(card) && fateDeck) fateDeck.unshift(ref);
					else this.discards[deckIdOf(card)].push(ref);
				}
				this.returnOffices(player);
				this.turnOrder = this.turnOrder.filter((id) => id !== playerId);
			}
		);
	}

	assignKingdom(playerId: string, kingdomId: string | null): void {
		const player = this.players.find((candidate) => candidate.id === playerId);
		if (!player) return;

		const nextKingdomId =
			kingdomId && this.kingdoms.some((kingdom) => kingdom.id === kingdomId) ? kingdomId : null;
		if (player.kingdomId === nextKingdomId) return;

		const kingdomName = this.kingdoms.find((kingdom) => kingdom.id === nextKingdomId)?.name;
		const description = kingdomName
			? this.text(
					`Assigna ${player.name} a ${kingdomName}`,
					`Assign ${player.name} to ${kingdomName}`
				)
			: this.text(`Deixa ${player.name} sense regne`, `Leave ${player.name} without a kingdom`);
		this.transaction(description, () => {
			// Offices are kingdom-bound, so they stay behind when a player changes kingdom.
			this.returnOffices(player);
			player.kingdomId = nextKingdomId;
		});
	}

	setResource(playerId: string, resource: PlayerResourceType, value: number): void {
		const player = this.players.find((candidate) => candidate.id === playerId);
		if (!player || !Number.isFinite(value)) return;

		const amount = Math.max(0, Math.round(value));
		if (player.resources[resource] === amount) return;
		const title = getResource(resource, this.locale).title;
		this.transaction(
			this.text(`${title} de ${player.name}: ${amount}`, `${title} of ${player.name}: ${amount}`),
			() => {
				player.resources[resource] = amount;
			}
		);
	}

	/** Changes one resource, or every resource when `resource` is null. */
	adjustResources(playerId: string, resource: PlayerResourceType | null, delta: number): void {
		const player = this.players.find((candidate) => candidate.id === playerId);
		if (!player) return;

		const types = resource ? [resource] : playerResourceTypes.filter((type) => type !== 'infamy');
		const scope = resource
			? getResource(resource, this.locale).title
			: this.text('Recursos', 'Resources');
		const amount = `${delta >= 0 ? '+' : ''}${delta}`;
		this.transaction(
			this.text(`${scope} de ${player.name}: ${amount}`, `${scope} of ${player.name}: ${amount}`),
			() => {
				for (const type of types) this.setResource(playerId, type, player.resources[type] + delta);
			}
		);
	}

	/** Sets one resource, or every resource when `resource` is null. */
	setResources(playerId: string, resource: PlayerResourceType | null, value: number): void {
		const player = this.players.find((candidate) => candidate.id === playerId);
		if (!player) return;

		const types = resource ? [resource] : playerResourceTypes.filter((type) => type !== 'infamy');
		const scope = resource
			? getResource(resource, this.locale).title
			: this.text('Recursos', 'Resources');
		this.transaction(
			this.text(`${scope} de ${player.name}: ${value}`, `${scope} of ${player.name}: ${value}`),
			() => {
				for (const type of types) this.setResource(playerId, type, value);
			}
		);
	}

	membersOf(kingdomId: string): Array<PlayerState> {
		return this.players.filter((player) => player.kingdomId === kingdomId);
	}

	/** The members of a kingdom, ordered by their position in the turn order. */
	membersInTurnOrder(kingdomId: string): Array<PlayerState> {
		const order: Record<string, number> = {};
		this.turnOrder.forEach((id, index) => {
			order[id] = index;
		});
		return this.membersOf(kingdomId).sort(
			(a, b) => (order[a.id] ?? Number.MAX_SAFE_INTEGER) - (order[b.id] ?? Number.MAX_SAFE_INTEGER)
		);
	}

	/** Players that belong to no kingdom, shown as the independents group. */
	independentPlayers(): Array<PlayerState> {
		return this.players.filter((player) => player.kingdomId === null);
	}

	/** The house card the player was dealt, which identifies their house while it is in hand. */
	houseCardOf(player: PlayerState): Card | undefined {
		for (const ref of player.hand) {
			const card = this.cardOf(ref);
			if (card?.type === 'house') return card;
		}

		return undefined;
	}

	/** The cards a player holds in hand: assets, tactics, the house and the goals. */
	private heldCards(player: PlayerState): Array<Card> {
		const cards: Array<Card> = [];
		for (const ref of player.hand) {
			const card = this.cardOf(ref);
			if (card) cards.push(card);
		}
		return cards;
	}

	/** The assets a player holds, counted by visibility. */
	assetSlotsOf(player: PlayerState): AssetSlots {
		return assetSlots(this.heldCards(player));
	}

	/** The assets a player holds beyond the limit, by visibility; zero when they fit. */
	assetsOverLimitOf(player: PlayerState): AssetSlots {
		return assetsOverLimit(this.heldCards(player));
	}

	/** How many assets a player holds, of both visibilities, as the bid effectiveness counts them. */
	assetsHeld(player: PlayerState): number {
		const slots = this.assetSlotsOf(player);
		return slots.visible + slots.hidden;
	}

	// Kingdoms

	addKingdom(): string {
		const id = makeUid();
		const name = nextKingdomName(this.kingdoms, this.locale);
		this.transaction(this.text(`Afegeix el regne ${name}`, `Add kingdom ${name}`), () => {
			this.kingdoms.push({
				id,
				name,
				stats: emptyKingdomStats(),
				crisisDefense: 0,
				crisisPaid: false,
				crisisDifficulty: null,
				// A kingdom joining later starts from the bag of the first crisis.
				crisisBag: initialCrisisBagCounts(),
				crisesResolved: 0,
				cards: createOfficeRefs(this.locale),
				fateDeck: this.drawFateDeck()
			});
		});
		return id;
	}

	/** Deals a new fate deck, with crisis and event cards drawn from their shared piles. */
	private drawFateDeck(): Array<CardRef> {
		const fateDeck = [
			...this.drawFromDeck('crisis', fateCardsPerType),
			...this.drawFromDeck('event', fateCardsPerType)
		];
		this.completeFateDeck(fateDeck, 'crisis');
		this.completeFateDeck(fateDeck, 'event');
		shuffle(fateDeck);
		return fateDeck;
	}

	/**
	 * Fills a fate deck up to the dealt amount. The shared piles hold a limited number
	 * of cards, so extra kingdoms are completed with further copies from the catalog.
	 */
	private completeFateDeck(fateDeck: Array<CardRef>, type: 'crisis' | 'event'): void {
		const dealt = fateDeck.filter((ref) => this.cardOf(ref)?.type === type).length;
		const missing = fateCardsPerType - dealt;
		if (missing <= 0) return;

		const candidates = cardsCatalog.all(this.locale).filter((card) => card.type === type);
		if (candidates.length === 0) return;

		const isDealt = (card: Card) => fateDeck.some((ref) => ref.cardId === card.id);
		const unused = candidates.filter((card) => !isDealt(card));
		const used = candidates.filter(isDealt);
		shuffle(unused);
		shuffle(used);

		// Cards not dealt yet come first, keeping the deck varied.
		const pool = [...unused, ...used];
		for (let index = 0; index < missing; index += 1) {
			fateDeck.push({ uid: makeUid(), cardId: pool[index].id });
		}
	}

	/** Draws the top card of a kingdom's fate deck into its card area. */
	drawFateCard(kingdomId: string): void {
		const kingdom = this.kingdoms.find((candidate) => candidate.id === kingdomId);
		if (!kingdom || kingdom.fateDeck.length === 0) return;

		this.transaction(
			this.text(
				`Reparteix una carta de destí a ${kingdom.name}`,
				`Deal a fate card to ${kingdom.name}`
			),
			() => {
				const ref = kingdom.fateDeck.pop();
				if (ref) kingdom.cards.push(ref);
			}
		);
	}

	removeKingdom(kingdomId: string): void {
		const index = this.kingdoms.findIndex((kingdom) => kingdom.id === kingdomId);
		if (index < 0) return;

		const kingdom = this.kingdoms[index];
		this.transaction(
			this.text(`Elimina el regne ${kingdom.name}`, `Remove kingdom ${kingdom.name}`),
			() => {
				this.kingdoms.splice(index, 1);
				// Its crisis and event cards go back to the shared piles, so other kingdoms can be dealt them.
				for (const ref of [...kingdom.fateDeck, ...kingdom.cards]) {
					const card = this.cardOf(ref);
					if (card && isFateCard(card)) this.decks[deckIdOf(card)].push(ref);
				}
				for (const player of this.players) {
					if (player.kingdomId !== kingdomId) continue;
					player.kingdomId = null;
					player.offices = [];
				}
			}
		);
	}

	setStat(kingdomId: string, stat: KingdomStatType, value: number): void {
		const kingdom = this.kingdoms.find((candidate) => candidate.id === kingdomId);
		if (!kingdom || !Number.isFinite(value)) return;

		const amount = clamp(value, kingdomStatMin, kingdomStatMax);
		if (kingdom.stats[stat] === amount) return;
		const title = getKingdomStat(stat, this.locale).title;
		this.transaction(
			this.text(`${title} de ${kingdom.name}: ${amount}`, `${title} of ${kingdom.name}: ${amount}`),
			() => {
				kingdom.stats[stat] = amount;
			}
		);
	}

	/** Changes one stat, or every stat when `stat` is null. */
	adjustStats(kingdomId: string, stat: KingdomStatType | null, delta: number): void {
		const kingdom = this.kingdoms.find((candidate) => candidate.id === kingdomId);
		if (!kingdom) return;

		const types = stat ? [stat] : kingdomStatTypes;
		const scope = stat ? getKingdomStat(stat, this.locale).title : this.text('Estats', 'Stats');
		const amount = `${delta >= 0 ? '+' : ''}${delta}`;
		this.transaction(
			this.text(`${scope} de ${kingdom.name}: ${amount}`, `${scope} of ${kingdom.name}: ${amount}`),
			() => {
				for (const type of types) this.setStat(kingdomId, type, kingdom.stats[type] + delta);
			}
		);
	}

	/** Sets one stat, or every stat when `stat` is null. */
	setStats(kingdomId: string, stat: KingdomStatType | null, value: number): void {
		const kingdom = this.kingdoms.find((candidate) => candidate.id === kingdomId);
		if (!kingdom) return;

		const types = stat ? [stat] : kingdomStatTypes;
		const scope = stat ? getKingdomStat(stat, this.locale).title : this.text('Estats', 'Stats');
		this.transaction(
			this.text(`${scope} de ${kingdom.name}: ${value}`, `${scope} of ${kingdom.name}: ${value}`),
			() => {
				for (const type of types) this.setStat(kingdomId, type, value);
			}
		);
	}

	setCrisisDefense(kingdomId: string, value: number): void {
		const kingdom = this.kingdoms.find((candidate) => candidate.id === kingdomId);
		if (!kingdom || !Number.isFinite(value)) return;

		const defense = Math.max(0, Math.round(value));
		if (kingdom.crisisDefense === defense) return;
		this.transaction(
			this.text(
				`Defensa de la crisi de ${kingdom.name}: ${defense}`,
				`Crisis defense of ${kingdom.name}: ${defense}`
			),
			() => {
				kingdom.crisisDefense = defense;
			}
		);
	}

	/** The crisis a kingdom is facing: the first crisis card in its card area, if any. */
	kingdomCrisis(kingdomId: string | null): Crisis | null {
		if (!kingdomId) return null;
		const kingdom = this.kingdoms.find((candidate) => candidate.id === kingdomId);
		if (!kingdom) return null;

		for (const ref of kingdom.cards) {
			const card = this.cardOf(ref);
			if (card?.type === 'crisis') return card;
		}
		return null;
	}

	/** The difficulty fixed for the kingdom's current crisis, or null when it has none. */
	crisisDifficulty(kingdomId: string | null): number | null {
		const fixed = this.fixedCrisisDifficulty(kingdomId);
		return fixed?.value ?? null;
	}

	/**
	 * The tokens drawn from the kingdom's bag for its current crisis, in the order they were
	 * drawn, with the danger each of them added to the difficulty.
	 */
	crisisDrawnTokens(kingdomId: string | null): Array<{ token: CrisisToken; danger: number }> {
		const fixed = this.fixedCrisisDifficulty(kingdomId);
		if (!fixed) return [];
		return fixed.tokens.map(({ id, danger }) => ({ token: getCrisisToken(id), danger }));
	}

	/** The difficulty of the kingdom's current crisis, if the crisis still matches it. */
	private fixedCrisisDifficulty(kingdomId: string | null): CrisisDifficulty | null {
		if (!kingdomId) return null;
		const kingdom = this.kingdoms.find((candidate) => candidate.id === kingdomId);
		const ref = kingdom?.cards.find((candidate) => this.cardOf(candidate)?.type === 'crisis');
		const fixed = kingdom?.crisisDifficulty;
		return ref && fixed?.cardUid === ref.uid ? fixed : null;
	}

	/**
	 * Fixes the difficulty of each kingdom's crisis the first time it is revealed, drawing a
	 * token from the kingdom's bag for each of its members, so that later changes such as a
	 * player leaving the kingdom do not alter it. Clears it with the crisis, returning the
	 * drawn tokens to the bag and moving the bag on to its next composition, so that the
	 * next crisis draws from the bag that follows.
	 */
	private fixCrisisDifficulties(): void {
		for (const kingdom of this.kingdoms) {
			const ref = kingdom.cards.find((candidate) => this.cardOf(candidate)?.type === 'crisis');
			const crisis = ref ? this.cardOf(ref) : null;
			if (!ref || crisis?.type !== 'crisis') {
				const crisisOver = kingdom.crisisDifficulty !== null;
				this.returnCrisisTokens(kingdom, true);
				if (crisisOver) this.finishCrisis(kingdom);
				continue;
			}
			if (kingdom.crisisDifficulty?.cardUid === ref.uid) continue;

			this.returnCrisisTokens(kingdom, true);

			const tokens = drawFromCrisisBag(kingdom.crisisBag, this.membersOf(kingdom.id).length).map(
				(token) => ({
					id: token.id,
					danger: crisisTokenDanger(token, crisis, this, kingdom)
				})
			);
			kingdom.crisisDifficulty = {
				cardUid: ref.uid,
				value: crisisDifficultyFromDangers(tokens.map((token) => token.danger)),
				tokens
			};
		}
	}

	/**
	 * Moves a kingdom past a crisis it has resolved, once its tokens are back in the bag,
	 * changing the composition of the bag for the crisis that comes next.
	 */
	private finishCrisis(kingdom: KingdomState): void {
		kingdom.crisesResolved += 1;
		changeCrisisBag(kingdom.crisisBag, kingdom.crisesResolved + 1);
	}

	/**
	 * Puts the tokens drawn for the kingdom's crisis back in its bag. They are kept in the
	 * record so the difficulty they set can still be explained, unless it is being cleared.
	 */
	private returnCrisisTokens(kingdom: KingdomState, clear = false): void {
		const fixed = kingdom.crisisDifficulty;
		if (fixed && fixed.tokens.length > 0) {
			returnToCrisisBag(
				kingdom.crisisBag,
				fixed.tokens.map((token) => token.id)
			);
			kingdom.crisisDifficulty = { ...fixed, tokens: [] };
		}
		if (clear) kingdom.crisisDifficulty = null;
	}

	/**
	 * The effective amounts a player contributes to a crisis: the amounts they selected
	 * while planning, limited by the resources they still have available.
	 */
	effectiveCrisisContribution(player: PlayerState, crisis: Crisis): PlayerContribution {
		const contribution: PlayerContribution = {};
		for (const resource of crisisContributionResources(crisis)) {
			const amount = Math.min(player.contribution[resource] ?? 0, player.resources[resource]);
			if (amount > 0) contribution[resource] = amount;
		}
		return contribution;
	}

	/**
	 * Detracts each member's effective crisis contribution from their reserve, leaving the
	 * crisis card in place. Paying only moves resources; the step and card are unchanged.
	 * The paid amounts are remembered, so later navigation shows what was actually paid.
	 */
	payCrisisContributions(kingdomId: string): void {
		const kingdom = this.kingdoms.find((candidate) => candidate.id === kingdomId);
		if (!kingdom) return;
		const crisis = this.kingdomCrisis(kingdomId);
		if (!crisis) return;

		this.transaction(
			this.text(
				`Paga les contribucions de ${kingdom.name}`,
				`Pay the contributions of ${kingdom.name}`
			),
			() => {
				for (const player of this.membersOf(kingdomId)) {
					const effective = this.effectiveCrisisContribution(player, crisis);
					for (const resource of playerResourceTypes) {
						const amount = effective[resource] ?? 0;
						if (amount > 0) {
							player.resources[resource] = Math.max(0, player.resources[resource] - amount);
						}
					}
					player.crisisPayments[kingdomId] = effective;
				}

				kingdom.crisisPaid = true;
			}
		);
	}

	/**
	 * What a player effectively contributes to a crisis: the amounts actually paid once the
	 * crisis has been paid, otherwise the planned amounts limited by available resources.
	 */
	crisisContributionFor(
		player: PlayerState,
		kingdomId: string,
		crisis: Crisis
	): PlayerContribution {
		return player.crisisPayments[kingdomId] ?? this.effectiveCrisisContribution(player, crisis);
	}

	// Production

	/** The player holding an office within a kingdom, or null when the office is unassigned. */
	private officeHolder(kingdomId: string, office: OfficeType): PlayerState | null {
		return (
			this.players.find(
				(player) =>
					player.kingdomId === kingdomId && player.offices.some((ref) => ref.cardId === office)
			) ?? null
		);
	}

	/**
	 * The player responsible for distributing a produced resource: the holder of its office,
	 * falling back to the king when the office is empty.
	 */
	productionResponsible(kingdomId: string, resource: ProductionResourceType): PlayerState | null {
		const office = productionOffice(resource);
		return this.officeHolder(kingdomId, office) ?? this.officeHolder(kingdomId, 'king');
	}

	/** How much of a resource a kingdom produces this turn. */
	productionAmount(kingdomId: string, resource: ProductionResourceType): number {
		const kingdom = this.kingdoms.find((candidate) => candidate.id === kingdomId);
		if (!kingdom) return 0;
		return kingdomProduction(this.membersOf(kingdomId).length, kingdom.stats)[resource];
	}

	/** The stored distribution of a production step, or its pristine default. */
	productionDistribution(
		kingdomId: string,
		resource: ProductionResourceType
	): ProductionDistribution {
		return (
			this.production.distributions[productionKey(kingdomId, resource)] ?? {
				extras: [],
				privilege: false,
				applied: false
			}
		);
	}

	private ensureProductionDistribution(
		kingdomId: string,
		resource: ProductionResourceType
	): ProductionDistribution {
		const key = productionKey(kingdomId, resource);
		let distribution = this.production.distributions[key];
		if (!distribution) {
			distribution = { extras: [], privilege: false, applied: false };
			this.production.distributions[key] = distribution;
		}
		return distribution;
	}

	/**
	 * Toggles the responsible player's privilege unit. The remainder recipients are trimmed
	 * to the new remainder size, so the split always matches what the kingdom produced.
	 */
	setProductionPrivilege(
		kingdomId: string,
		resource: ProductionResourceType,
		value: boolean
	): void {
		const key = productionKey(kingdomId, resource);
		const distribution = this.production.distributions[key];
		if ((distribution?.privilege ?? false) === value) return;

		this.transaction(
			this.text(
				`Privilegi de producció: ${value ? 'sí' : 'no'}`,
				`Production privilege: ${value ? 'yes' : 'no'}`
			),
			() => {
				const current = this.ensureProductionDistribution(kingdomId, resource);
				current.privilege = value;

				const members = this.membersInTurnOrder(kingdomId);
				if (members.length === 0) return;
				const total = this.productionAmount(kingdomId, resource);
				const remaining = Math.max(0, total - (value ? 1 : 0));
				current.extras = current.extras.slice(0, remaining % members.length);
			}
		);
	}

	/**
	 * Seeds a production step with its default split the first time it is presented: the
	 * responsible player keeps the privilege unit and receives the first remainder unit, while
	 * the rest of the remainder is left for the user to assign.
	 */
	initializeProductionStep(kingdomId: string, resource: ProductionResourceType): void {
		const kingdom = this.kingdoms.find((candidate) => candidate.id === kingdomId);
		if (!kingdom) return;

		const key = productionKey(kingdomId, resource);
		if (this.production.distributions[key]) return;

		const members = this.membersInTurnOrder(kingdomId);
		if (members.length === 0) return;

		const total = this.productionAmount(kingdomId, resource);
		const responsible = this.productionResponsible(kingdomId, resource);
		const privilege = responsible ? 1 : 0;
		const remaining = Math.max(0, total - privilege);
		const extra = remaining % members.length;

		const title = getResource(resource, this.locale).title;
		this.transaction(
			this.text(
				`Repartiment equitatiu de ${title} a ${kingdom.name}`,
				`Even split of ${title} for ${kingdom.name}`
			),
			() => {
				const distribution = this.ensureProductionDistribution(kingdomId, resource);
				distribution.privilege = responsible !== null;
				distribution.extras = responsible && extra > 0 ? [responsible.id] : [];
			}
		);
	}

	/** Clears every assignment of a production step, including the privilege and remainder. */
	resetProductionStep(kingdomId: string, resource: ProductionResourceType): void {
		const distribution = this.production.distributions[productionKey(kingdomId, resource)];
		if (!distribution) return;
		if (distribution.extras.length === 0 && !distribution.privilege) return;

		const title = getResource(resource, this.locale).title;
		this.transaction(
			this.text(`Reinicia el repartiment de ${title}`, `Reset the split of ${title}`),
			() => {
				distribution.extras = [];
				distribution.privilege = false;
			}
		);
	}

	/** The base amount every member of an even split receives. */
	productionBase(kingdomId: string, resource: ProductionResourceType): number {
		const kingdom = this.kingdoms.find((candidate) => candidate.id === kingdomId);
		if (!kingdom) return 0;

		const members = this.membersInTurnOrder(kingdomId);
		if (members.length === 0) return 0;

		const total = this.productionAmount(kingdomId, resource);
		const privilege = this.productionDistribution(kingdomId, resource).privilege ? 1 : 0;
		return Math.floor(Math.max(0, total - privilege) / members.length);
	}

	/** How many members receive the remainder unit of an even split. */
	productionExtraCount(kingdomId: string, resource: ProductionResourceType): number {
		const kingdom = this.kingdoms.find((candidate) => candidate.id === kingdomId);
		if (!kingdom) return 0;

		const members = this.membersInTurnOrder(kingdomId);
		if (members.length === 0) return 0;

		const total = this.productionAmount(kingdomId, resource);
		const privilege = this.productionDistribution(kingdomId, resource).privilege ? 1 : 0;
		return Math.max(0, total - privilege) % members.length;
	}

	/** Moves a member into or out of the remainder recipients of an even split. */
	setProductionExtra(
		kingdomId: string,
		resource: ProductionResourceType,
		playerId: string,
		inExtras: boolean
	): void {
		const player = this.players.find((candidate) => candidate.id === playerId);
		if (!player) return;

		const distribution = this.productionDistribution(kingdomId, resource);
		const extras = [...distribution.extras];
		const alreadyIn = extras.includes(playerId);
		if (alreadyIn === inExtras) return;

		if (inExtras) {
			if (extras.length >= this.productionExtraCount(kingdomId, resource)) return;
			extras.push(playerId);
		} else {
			const index = extras.indexOf(playerId);
			if (index >= 0) extras.splice(index, 1);
		}

		this.transaction(
			this.text(
				`Resta de la producció de ${player.name}`,
				`Remainder of the production of ${player.name}`
			),
			() => {
				const current = this.ensureProductionDistribution(kingdomId, resource);
				current.extras = extras;
			}
		);
	}

	/** The amount each member receives for a production step, by player id. */
	productionAssignedAmounts(
		kingdomId: string,
		resource: ProductionResourceType
	): Record<string, number> {
		const amounts: Record<string, number> = {};
		const kingdom = this.kingdoms.find((candidate) => candidate.id === kingdomId);
		if (!kingdom) return amounts;

		const members = this.membersInTurnOrder(kingdomId);
		if (members.length === 0) return amounts;

		const distribution = this.productionDistribution(kingdomId, resource);

		const total = this.productionAmount(kingdomId, resource);
		const privilege = distribution.privilege ? 1 : 0;
		const remaining = Math.max(0, total - privilege);
		const base = Math.floor(remaining / members.length);
		const extra = remaining % members.length;
		const extras = distribution.extras
			.filter((id) => members.some((member) => member.id === id))
			.slice(0, extra);
		const responsible = this.productionResponsible(kingdomId, resource);

		for (const member of members) {
			let amount = base;
			if (member.id === responsible?.id) amount += privilege;
			if (extras.includes(member.id)) amount += 1;
			amounts[member.id] = amount;
		}
		return amounts;
	}

	/** The total amount assigned for a production step. */
	productionAssignedTotal(kingdomId: string, resource: ProductionResourceType): number {
		return Object.values(this.productionAssignedAmounts(kingdomId, resource)).reduce(
			(sum, amount) => sum + amount,
			0
		);
	}

	/**
	 * Pays a kingdom production step out to its members. The whole amount must be assigned
	 * first, and the step can only be paid once. Returns whether the step was paid.
	 */
	applyProduction(kingdomId: string, resource: ProductionResourceType): boolean {
		const kingdom = this.kingdoms.find((candidate) => candidate.id === kingdomId);
		if (!kingdom) return false;

		const key = productionKey(kingdomId, resource);
		const distribution = this.production.distributions[key];
		if (!distribution || distribution.applied) return false;

		const members = this.membersInTurnOrder(kingdomId);
		const total = this.productionAmount(kingdomId, resource);
		const amounts = this.productionAssignedAmounts(kingdomId, resource);
		const assigned = members.reduce((sum, member) => sum + (amounts[member.id] ?? 0), 0);
		if (assigned !== total) return false;

		this.transaction(
			this.text(
				`Reparteix la producció de ${kingdom.name}`,
				`Distribute the production of ${kingdom.name}`
			),
			() => {
				for (const member of members) {
					const amount = amounts[member.id] ?? 0;
					if (amount > 0) member.resources[resource] += amount;
				}
				distribution.applied = true;
			}
		);
		return true;
	}

	/** Sets how many units of a resource a kingdomless player takes, within their three picks. */
	setIndependentProduction(
		playerId: string,
		resource: ProductionResourceType,
		count: number
	): void {
		const player = this.players.find((candidate) => candidate.id === playerId);
		if (!player) return;

		const current = this.production.independent[playerId] ?? [];
		const otherCount = current.filter((candidate) => candidate !== resource).length;
		const currentCount = current.length - otherCount;
		const nextCount = clamp(count, 0, independentProductionResourceCount - otherCount);
		if (nextCount === currentCount) return;

		const next = [
			...current.filter((candidate) => candidate !== resource),
			...Array<ProductionResourceType>(nextCount).fill(resource)
		];

		this.transaction(
			this.text(
				`Producció independent de ${player.name}`,
				`Independent production of ${player.name}`
			),
			() => {
				if (next.length > 0) this.production.independent[playerId] = next;
				else delete this.production.independent[playerId];
			}
		);
	}

	/** Pays out the chosen resources to every player without a kingdom, once. */
	applyIndependentProduction(): boolean {
		const independents = this.independentPlayers();
		if (independents.length === 0 || this.production.independentApplied) return false;

		for (const player of independents) {
			const chosen = this.production.independent[player.id] ?? [];
			if (chosen.length !== independentProductionResourceCount) return false;
		}

		this.transaction(
			this.text(
				'Reparteix la producció dels jugadors sense regne',
				'Distribute the production of kingdomless players'
			),
			() => {
				for (const player of independents) {
					for (const resource of this.production.independent[player.id] ?? []) {
						player.resources[resource] += 1;
					}
				}
				this.production.independentApplied = true;
			}
		);
		return true;
	}

	// Cards

	cardOf(ref: CardRef): Card | undefined {
		return cardsCatalog.byId(ref.cardId, this.locale);
	}

	capabilitiesOf(player: PlayerState): Array<CardCapability> {
		const capabilities: Array<CardCapability> = [...commonCapabilities(this.locale)];
		for (const ref of [...player.offices, ...player.hand]) {
			const card = this.cardOf(ref);
			if (!card) continue;
			card.capabilities.forEach((capability, index) => {
				capabilities.push(new CardCapability(card, capability, index));
			});
		}
		return capabilities;
	}

	/**
	 * Capabilities that can be planned, derived from the cards the player holds and from the
	 * common cards, which every player has. Cards with several identical copies get one key
	 * per copy, so each copy can be planned separately.
	 */
	plannableCapabilities(player: PlayerState): Array<PlannableCapability> {
		const capabilities: Array<PlannableCapability> = commonCapabilities(this.locale).flatMap(
			(cardCapability) =>
				plannableCapabilityTypes.has(cardCapability.capability.type)
					? [{ key: `common:${cardCapability.id}`, cardCapability }]
					: []
		);
		const occurrences: Record<string, number> = {};

		for (const ref of [...player.hand, ...player.offices]) {
			const card = this.cardOf(ref);
			if (!card) continue;

			const occurrence = occurrences[card.id] ?? 0;
			occurrences[card.id] = occurrence + 1;

			card.capabilities.forEach((capability, index) => {
				if (!plannableCapabilityTypes.has(capability.type)) return;
				capabilities.push({
					key: `${card.id}#${occurrence}:${index}`,
					cardCapability: new CardCapability(card, capability, index)
				});
			});
		}

		return capabilities;
	}

	/** The player's plan, completing the persisted order with capabilities gained since. */
	planOf(player: PlayerState): PlayerPlanView {
		const capabilities = this.plannableCapabilities(player);
		// Keys of capabilities the player no longer has, or that moved to another list, are dropped.
		const plannedList = (keys: Array<string>, type: CapabilityType) =>
			uniqueStrings(keys).flatMap((key) => {
				const capability = capabilities.find((candidate) => candidate.key === key);
				return capability && capability.cardCapability.capability.type === type ? [capability] : [];
			});

		return {
			indications: capabilities.filter(
				(capability) => capability.cardCapability.capability.type === 'indication'
			),
			actions: plannedList(player.plan.actions, 'action'),
			secrets: plannedList(player.plan.secrets, 'secret'),
			confirmed: player.plan.confirmed
		};
	}

	/** Fills the persisted plan with the capabilities of the player's current cards. */
	private normalizePlan(player: PlayerState): void {
		const plan = this.planOf(player);
		player.plan.actions = plan.actions.map((capability) => capability.key);
		player.plan.secrets = plan.secrets.map((capability) => capability.key);
	}

	/** The value typed into an `{input …}` field of a player's plan. */
	planInput(playerId: string, key: string): string {
		const player = this.players.find((candidate) => candidate.id === playerId);
		return player?.plan.inputs[key] ?? '';
	}

	/** Stores the value typed into an `{input …}` field of a player's plan. */
	setPlanInput(playerId: string, key: string, value: string): void {
		const player = this.players.find((candidate) => candidate.id === playerId);
		if (!player) return;
		if ((player.plan.inputs[key] ?? '') === value) return;

		this.transaction(this.text(`Pla de ${player.name}`, `Plan for ${player.name}`), () => {
			if (value) player.plan.inputs[key] = value;
			else delete player.plan.inputs[key];
		});
	}

	/** Sets the vigilance a player gives while planning. */
	setVigilance(playerId: string, value: number): void {
		const player = this.players.find((candidate) => candidate.id === playerId);
		if (!player || !Number.isFinite(value)) return;

		const vigilance = Math.max(0, Math.round(value));
		if (player.vigilance === vigilance) return;
		this.transaction(this.text(`Pla de ${player.name}`, `Plan for ${player.name}`), () => {
			player.vigilance = vigilance;
		});
	}

	/** Updates one acquisition of a player's plan, e.g. its card or the gold paid. */
	setAcquisition(playerId: string, index: number, patch: Partial<Acquisition>): void {
		const player = this.players.find((candidate) => candidate.id === playerId);
		if (!player || index < 0 || index >= player.acquisitions.length) return;

		this.transaction(this.text(`Pla de ${player.name}`, `Plan for ${player.name}`), () => {
			const acquisition = player.acquisitions[index];
			if (patch.cardId !== undefined) acquisition.cardId = patch.cardId;
			if (patch.gold !== undefined && Number.isFinite(patch.gold)) {
				acquisition.gold = Math.max(0, Math.round(patch.gold));
			}
		});
	}

	/**
	 * The corrected offers of one bidding round: one per player, holding the asset they
	 * declared, the gold they can actually pay and the effectiveness bids are compared by.
	 * Favour counts as gold for the correction, and bids whose effectiveness is zero or
	 * less (or that name no asset) are ignored.
	 */
	assetBidOffers(index: number): Array<AssetBidOffer> {
		const offers: Array<AssetBidOffer> = [];
		for (const player of this.players) {
			const acquisition = player.acquisitions[index];
			if (!acquisition?.cardId) continue;
			const gold = Math.max(
				0,
				Math.min(Math.round(acquisition.gold), player.resources.gold + player.resources.favour)
			);
			const assets = this.assetsHeld(player);
			const effective = bidEffectiveness(gold, assets);
			if (effective <= 0) continue;
			offers.push({ player, cardId: acquisition.cardId, gold, effective, assets });
		}
		return offers;
	}

	/**
	 * The single winner of an asset's bidding round, or null when there is none: the
	 * most effective bid wins, ties are broken by the lowest prestige, and a tie that
	 * remains after that leaves the asset unresolved.
	 */
	assetBidWinner(index: number, cardId: string): PlayerState | null {
		const offers = this.assetBidOffers(index).filter((offer) => offer.cardId === cardId);
		if (offers.length === 0) return null;

		const maxEffective = Math.max(...offers.map((offer) => offer.effective));
		const highest = offers.filter((offer) => offer.effective === maxEffective);
		if (highest.length === 1) return highest[0].player;

		const minPrestige = Math.min(...highest.map((offer) => offer.player.resources.prestige));
		const tied = highest.filter((offer) => offer.player.resources.prestige === minPrestige);
		return tied.length === 1 ? tied[0].player : null;
	}

	/**
	 * Resolves a bidding round: every market asset with a single winner moves to that
	 * winner's hand, the winner pays the offer from their gold and favour, and the
	 * asset leaves the market.
	 */
	resolveAssetBids(index: number): void {
		if ((this.resolution.resolvedAssetBids ?? []).includes(index)) return;

		const offers = this.assetBidOffers(index);
		if (offers.length === 0) return;

		const wins: Array<{ ref: CardRef; winner: PlayerState; gold: number }> = [];
		for (const ref of this.market) {
			const card = this.cardOf(ref);
			if (!card) continue;
			const winner = this.assetBidWinner(index, card.id);
			if (!winner) continue;
			const offer = offers.find(
				(candidate) => candidate.player.id === winner.id && candidate.cardId === card.id
			);
			if (!offer) continue;
			wins.push({ ref, winner, gold: offer.gold });
		}

		if (wins.length === 0) {
			this.resolution = {
				...this.resolution,
				resolvedAssetBids: [...(this.resolution.resolvedAssetBids ?? []), index]
			};
			return;
		}

		const assetCount = countOf(
			wins.length,
			this.text('actiu', 'asset'),
			this.text('actius', 'assets')
		);
		this.transaction(this.text(`Reparteix ${assetCount}`, `Distribute ${assetCount}`), () => {
			this.resolution = {
				...this.resolution,
				resolvedAssetBids: [...(this.resolution.resolvedAssetBids ?? []), index]
			};

			this.market = this.market.filter((ref) => !wins.some((win) => win.ref.uid === ref.uid));
			for (const { ref, winner, gold } of wins) {
				this.payBidCost(winner, gold);
				winner.hand.push(ref);
			}
		});
	}

	/** Pays a bid from a player's gold first, then their favour, as the rules allow. */
	private payBidCost(player: PlayerState, amount: number): void {
		const paidGold = Math.min(amount, player.resources.gold);
		player.resources.gold = Math.max(0, player.resources.gold - paidGold);
		player.resources.favour = Math.max(0, player.resources.favour - (amount - paidGold));
	}

	/** Sets how much a player contributes to the current crisis with one resource. */
	setContribution(playerId: string, resource: PlayerResourceType, value: number): void {
		const player = this.players.find((candidate) => candidate.id === playerId);
		if (!player || !Number.isFinite(value)) return;

		const amount = Math.max(0, Math.round(value));
		if ((player.contribution[resource] ?? 0) === amount) return;
		this.transaction(this.text(`Pla de ${player.name}`, `Plan for ${player.name}`), () => {
			if (amount) player.contribution[resource] = amount;
			else delete player.contribution[resource];
		});
	}

	/** Adds or removes a capability's cost from the resources a player expects to spend. */
	private adjustPlannedSpend(player: PlayerState, cost: PlayerContribution, sign: 1 | -1): void {
		for (const resource of playerResourceTypes) {
			const amount = (cost[resource] ?? 0) * sign;
			if (!amount) continue;

			const next = Math.max(0, Math.round((player.plannedSpend[resource] ?? 0) + amount));
			if (next) player.plannedSpend[resource] = next;
			else delete player.plannedSpend[resource];
		}
	}

	/** Sets how much of a resource a player expects to spend on this turn's plan. */
	setPlannedSpend(playerId: string, resource: PlayerResourceType, value: number): void {
		const player = this.players.find((candidate) => candidate.id === playerId);
		if (!player || !Number.isFinite(value)) return;

		const amount = Math.max(0, Math.round(value));
		if ((player.plannedSpend[resource] ?? 0) === amount) return;
		this.transaction(this.text(`Pla de ${player.name}`, `Plan for ${player.name}`), () => {
			if (amount) player.plannedSpend[resource] = amount;
			else delete player.plannedSpend[resource];
		});
	}

	/** Clears the indications a player gave while planning: vigilance, acquisitions, contribution and planned spend. */
	resetIndications(playerId: string): void {
		const player = this.players.find((candidate) => candidate.id === playerId);
		if (!player) return;

		this.transaction(
			this.text(
				`Neteja les indicacions de ${player.name}`,
				`Clear the indications of ${player.name}`
			),
			() => {
				player.vigilance = 0;
				player.acquisitions = emptyAcquisitions();
				player.contribution = {};
				player.plannedSpend = {};
				player.crisisPayments = {};
			}
		);
	}

	/** Resets every player's vigilance, acquisitions, contribution and planned spend to their defaults. */
	clearAllIndications(): void {
		this.transaction(
			this.text(
				'Neteja les indicacions de tots els jugadors',
				'Clear the indications of all players'
			),
			() => {
				for (const player of this.players) this.resetIndications(player.id);
			}
		);
	}

	/** Drops the scratch state of the production phase, e.g. when the resolution is stopped. */
	clearProduction(): void {
		this.transaction(this.text('Neteja la producció', 'Clear production'), () => {
			this.production = emptyProductionState();
		});
	}

	/** Appends a capability to the plan list of its type, ignoring the ones that cannot be planned. */
	addToPlan(playerId: string, key: string): void {
		const player = this.players.find((candidate) => candidate.id === playerId);
		if (!player) return;

		this.normalizePlan(player);
		const capability = this.plannableCapabilities(player).find(
			(candidate) => candidate.key === key
		);
		if (!capability) return;

		const list = planListOf(capability.cardCapability.capability.type);
		if (!list || player.plan[list].includes(key)) return;

		this.transaction(this.text(`Pla de ${player.name}`, `Plan for ${player.name}`), () => {
			player.plan[list].push(key);
			this.adjustPlannedSpend(player, capabilityCost(capability), 1);
		});
	}

	/** Removes a capability from the plan. */
	removeFromPlan(playerId: string, key: string): void {
		const player = this.players.find((candidate) => candidate.id === playerId);
		if (!player) return;

		this.normalizePlan(player);
		if (!player.plan.actions.includes(key) && !player.plan.secrets.includes(key)) return;

		const capability = this.plannableCapabilities(player).find(
			(candidate) => candidate.key === key
		);
		const without = (keys: Array<string>) => keys.filter((candidate) => candidate !== key);
		this.transaction(this.text(`Pla de ${player.name}`, `Plan for ${player.name}`), () => {
			player.plan.actions = without(player.plan.actions);
			player.plan.secrets = without(player.plan.secrets);
			if (capability) this.adjustPlannedSpend(player, capabilityCost(capability), -1);
		});
	}

	/** Moves a planned capability to another position within its list. */
	moveInPlan(playerId: string, key: string, index: number): void {
		const player = this.players.find((candidate) => candidate.id === playerId);
		if (!player) return;

		this.normalizePlan(player);
		const list = player.plan.actions.includes(key)
			? player.plan.actions
			: player.plan.secrets.includes(key)
				? player.plan.secrets
				: null;
		const from = list?.indexOf(key) ?? -1;
		if (!list || from < 0) return;

		this.transaction(this.text(`Pla de ${player.name}`, `Plan for ${player.name}`), () => {
			list.splice(from, 1);
			// Within the same list, the index is taken before the capability was removed.
			const insertAt = from < index ? index - 1 : index;
			list.splice(Math.min(Math.max(insertAt, 0), list.length), 0, key);
		});
	}

	/** Empties the planned capabilities of one type, including the values typed into them. */
	clearPlanList(playerId: string, list: PlanListId): void {
		const player = this.players.find((candidate) => candidate.id === playerId);
		if (!player) return;

		const capabilities = this.plannableCapabilities(player);
		this.transaction(this.text(`Pla de ${player.name}`, `Plan for ${player.name}`), () => {
			const removed = player.plan[list];
			for (const key of removed) {
				const prefix = `${key}:`;
				for (const inputKey of Object.keys(player.plan.inputs)) {
					if (inputKey.startsWith(prefix)) delete player.plan.inputs[inputKey];
				}

				const capability = capabilities.find((candidate) => candidate.key === key);
				if (capability) this.adjustPlannedSpend(player, capabilityCost(capability), -1);
			}
			player.plan[list] = [];
		});
	}

	/** Empties the plan of a player and unconfirms it. */
	resetPlan(playerId: string): void {
		const player = this.players.find((candidate) => candidate.id === playerId);
		if (!player) return;

		this.transaction(this.text(`Pla de ${player.name}`, `Plan for ${player.name}`), () => {
			player.plan.actions = [];
			player.plan.secrets = [];
			player.plan.confirmed = false;
			player.plan.inputs = {};
			player.plannedSpend = {};
		});
	}

	/** Confirms a plan, moving the player up with the ones that already confirmed. */
	confirmPlan(playerId: string): void {
		const player = this.players.find((candidate) => candidate.id === playerId);
		if (!player) return;

		this.normalizePlan(player);
		player.plan.confirmed = true;

		const others = this.turnOrder.filter((id) => id !== playerId);
		let insertAt = 0;
		others.forEach((id, index) => {
			const confirmed = this.players.find((candidate) => candidate.id === id)?.plan.confirmed;
			if (confirmed) insertAt = index + 1;
		});
		this.turnOrder = [...others.slice(0, insertAt), playerId, ...others.slice(insertAt)];
	}

	/** Returns every capability of every player to their available list and unconfirms them. */
	resetTurnOrder(): void {
		this.transaction(
			this.text('Reinicia la planificació del torn', 'Reset the turn planning'),
			() => {
				for (const player of this.players) {
					this.resetPlan(player.id);
					this.resetIndications(player.id);
				}
				for (const kingdom of this.kingdoms) {
					kingdom.crisisDefense = 0;
					kingdom.crisisPaid = false;
				}
				this.production = emptyProductionState();
			}
		);
	}

	/** Moves a player to another position in the turn order. */
	moveInTurnOrder(playerId: string, index: number): void {
		const from = this.turnOrder.indexOf(playerId);
		if (from < 0) return;

		this.transaction(this.text('Reordena el torn', 'Reorder the turn'), () => {
			// The index is taken in the list before the player is removed.
			const [id] = this.turnOrder.splice(from, 1);
			const insertAt = from < index ? index - 1 : index;
			this.turnOrder.splice(Math.min(Math.max(insertAt, 0), this.turnOrder.length), 0, id);
		});
	}

	/** Describes a card move for the undo history, naming where the card goes to. */
	private describeMove(card: Card, target: Zone): string {
		const title = card.title;
		switch (target.kind) {
			case 'hand': {
				const player = this.players.find((candidate) => candidate.id === target.playerId);
				return player
					? this.text(
							`Mou ${title} a la mà de ${player.name}`,
							`Move ${title} to the hand of ${player.name}`
						)
					: this.text(`Mou ${title}`, `Move ${title}`);
			}
			case 'laws':
				return this.text(`Mou ${title} a les lleis`, `Move ${title} to the laws`);
			case 'market':
				return this.text(`Mou ${title} al mercat`, `Move ${title} to the market`);
			case 'deck':
				return this.text(`Retorna ${title} a la baralla`, `Return ${title} to the deck`);
			case 'discard':
				return this.text(`Descarta ${title}`, `Discard ${title}`);
			case 'kingdom-cards':
			case 'kingdom-offices': {
				const kingdom = this.kingdoms.find((candidate) => candidate.id === target.kingdomId);
				return kingdom
					? this.text(`Mou ${title} a ${kingdom.name}`, `Move ${title} to ${kingdom.name}`)
					: this.text(`Mou ${title}`, `Move ${title}`);
			}
			case 'player-offices': {
				const player = this.players.find((candidate) => candidate.id === target.playerId);
				return player
					? this.text(`Assigna ${title} a ${player.name}`, `Assign ${title} to ${player.name}`)
					: this.text(`Mou ${title}`, `Move ${title}`);
			}
		}
	}

	/**
	 * Moves a card between zones. Dragging a deck moves its top card; invalid
	 * source/target combinations are ignored.
	 */
	moveCard(source: Zone, target: Zone, uid?: string): void {
		if (zoneKey(source) === zoneKey(target)) return;
		if (isOfficeZone(source) || isOfficeZone(target)) {
			this.moveOffice(source, target, uid);
			return;
		}

		const sourceCards = this.cardsIn(source);
		const targetCards = this.cardsIn(target);
		if (!sourceCards || !targetCards || sourceCards.length === 0) return;

		const index =
			source.kind === 'deck'
				? sourceCards.length - 1
				: sourceCards.findIndex((ref) => ref.uid === uid);
		if (index < 0) return;

		const ref = sourceCards[index];
		const card = this.cardOf(ref);
		if (!card || !this.canPlace(card, target)) return;

		this.transaction(this.describeMove(card, target), () => {
			// Discarded or returned fate cards go back to the deck of their kingdom.
			if ((target.kind === 'deck' || target.kind === 'discard') && isFateCard(card)) {
				const fateDeck = this.fateDeckOf(source);
				if (fateDeck) {
					sourceCards.splice(index, 1);
					fateDeck.unshift(ref);
					return;
				}
			}

			sourceCards.splice(index, 1);
			if (target.kind === 'laws') {
				let slot = 0;
				while (this.laws.some((law) => law.slot === slot)) slot += 1;
				this.laws.push({ uid: ref.uid, cardId: ref.cardId, slot });
				this.laws.sort((a, b) => a.slot - b.slot);
			} else {
				targetCards.push({ uid: ref.uid, cardId: ref.cardId });
			}
		});
	}

	/** The fate deck a crisis or event card belongs to, judged by where it currently is. */
	private fateDeckOf(zone: Zone): Array<CardRef> | null {
		switch (zone.kind) {
			case 'kingdom-cards':
			case 'kingdom-offices':
				return this.kingdoms.find((kingdom) => kingdom.id === zone.kingdomId)?.fateDeck ?? null;
			case 'hand':
			case 'player-offices': {
				const kingdomId = this.players.find((player) => player.id === zone.playerId)?.kingdomId;
				return this.kingdoms.find((kingdom) => kingdom.id === kingdomId)?.fateDeck ?? null;
			}
			default:
				return null;
		}
	}

	/** Finds a card instance and the zone that currently holds it. */
	findCard(uid: string): { zone: Zone; ref: CardRef } | null {
		const laws = this.laws.find((ref) => ref.uid === uid);
		if (laws) return { zone: { kind: 'laws' }, ref: laws };

		const market = this.market.find((ref) => ref.uid === uid);
		if (market) return { zone: { kind: 'market' }, ref: market };

		for (const deckId of deckIds) {
			const ref = this.decks[deckId].find((candidate) => candidate.uid === uid);
			if (ref) return { zone: { kind: 'deck', deckId }, ref };

			const discarded = this.discards[deckId].find((candidate) => candidate.uid === uid);
			if (discarded) return { zone: { kind: 'discard', deckId }, ref: discarded };
		}

		for (const kingdom of this.kingdoms) {
			const ref = kingdom.cards.find((candidate) => candidate.uid === uid);
			if (ref) {
				const card = this.cardOf(ref);
				return {
					zone:
						card?.type === 'office'
							? { kind: 'kingdom-offices', kingdomId: kingdom.id }
							: { kind: 'kingdom-cards', kingdomId: kingdom.id },
					ref
				};
			}
		}

		for (const player of this.players) {
			const office = player.offices.find((candidate) => candidate.uid === uid);
			if (office) return { zone: { kind: 'player-offices', playerId: player.id }, ref: office };

			const hand = player.hand.find((candidate) => candidate.uid === uid);
			if (hand) return { zone: { kind: 'hand', playerId: player.id }, ref: hand };
		}

		return null;
	}

	/** Describes a change to several cards, naming the single card when there is only one. */
	private describeCards(verb: string, uids: ReadonlyArray<string>, suffix = ''): string {
		const titles = uids.flatMap((uid) => {
			const found = this.findCard(uid);
			const card = found && this.cardOf(found.ref);
			return card ? [card.title] : [];
		});

		const ending = suffix ? ` ${suffix}` : '';
		return titles.length === 1
			? `${verb} ${titles[0]}${ending}`
			: `${verb} ${countOf(
					titles.length,
					this.text('carta', 'card'),
					this.text('cartes', 'cards')
				)}${ending}`;
	}

	/** Moves cards to their deck's discard pile. */
	discardCards(uids: Iterable<string>): void {
		const cards = [...uids];
		if (cards.length === 0) return;

		this.transaction(this.describeCards(this.text('Descarta', 'Discard'), cards), () => {
			for (const uid of cards) {
				const found = this.findCard(uid);
				if (!found) continue;
				const card = this.cardOf(found.ref);
				if (!card) continue;
				this.moveCard(found.zone, { kind: 'discard', deckId: deckIdOf(card) }, uid);
			}
		});
	}

	/** Returns cards to the top of their deck. */
	returnCardsToDecks(uids: Iterable<string>): void {
		const cards = [...uids];
		if (cards.length === 0) return;

		this.transaction(
			this.describeCards(
				this.text('Retorna', 'Return'),
				cards,
				this.text('a la baralla', 'to the deck')
			),
			() => {
				for (const uid of cards) {
					const found = this.findCard(uid);
					if (!found) continue;
					const card = this.cardOf(found.ref);
					if (!card) continue;
					this.moveCard(found.zone, { kind: 'deck', deckId: deckIdOf(card) }, uid);
				}
			}
		);
	}

	/**
	 * Acquires cards for players and kingdoms. Non-office cards are drawn from their deck,
	 * while offices move the kingdom's single copy to the target.
	 */
	acquireCards(
		targets: { playerIds: Iterable<string>; kingdomIds: Iterable<string> },
		amount: number,
		type: ConcreteTypeKey
	): void {
		const count = Math.max(0, Math.floor(amount));
		if (count === 0) return;

		const label = typeLabel(type, this.locale).toLowerCase();
		const description =
			count === 1
				? this.text(`Adquireix ${label}`, `Acquire ${label}`)
				: this.text(`Adquireix ${label} ×${count}`, `Acquire ${label} ×${count}`);
		this.transaction(description, () => {
			for (const playerId of targets.playerIds) {
				const player = this.players.find((candidate) => candidate.id === playerId);
				if (!player) continue;
				for (let index = 0; index < count; index += 1) this.acquireForPlayer(player, type);
			}

			for (const kingdomId of targets.kingdomIds) {
				const kingdom = this.kingdoms.find((candidate) => candidate.id === kingdomId);
				if (!kingdom) continue;
				for (let index = 0; index < count; index += 1) this.acquireForKingdom(kingdom, type);
			}
		});
	}

	private acquireForPlayer(player: PlayerState, type: ConcreteTypeKey): void {
		if (isOfficeTypeKey(type)) {
			if (!player.kingdomId) return;
			const cardId = officeCardId(type);
			if (player.offices.some((office) => office.cardId === cardId)) return;

			const match = this.findOffice(player.kingdomId, cardId);
			if (!match) return;
			match.offices.splice(match.index, 1);
			player.offices.push(match.ref);
			return;
		}

		const deckId = deckIdForType(type);
		if (!deckId) return;
		const [ref] = this.drawFromDeck(deckId, 1, acquisitionFilter(type));
		if (ref) player.hand.push(ref);
	}

	private acquireForKingdom(kingdom: KingdomState, type: ConcreteTypeKey): void {
		if (isOfficeTypeKey(type)) {
			const cardId = officeCardId(type);
			if (kingdom.cards.some((office) => office.cardId === cardId)) return;

			const match = this.findOffice(kingdom.id, cardId);
			if (!match) return;
			match.offices.splice(match.index, 1);
			kingdom.cards.push(match.ref);
			return;
		}

		const deckId = deckIdForType(type);
		if (!deckId) return;
		const [ref] = this.drawFromDeck(deckId, 1, acquisitionFilter(type));
		if (ref) kingdom.cards.push(ref);
	}

	/**
	 * Compacts and fills the law row to its target size without expiring any law.
	 * Unlike end-of-turn renewal, this is a manual sandbox helper and setup routine.
	 */
	refillLaws(): void {
		const target = lawRowSize(this.players.length);

		this.transaction(this.text('Reomple les lleis', 'Refill the laws'), () => {
			this.fillLawRow(target);
		});
	}

	/**
	 * Renews the law row at the end of the turn: discards expiration slots, compacts the
	 * remaining laws to the left and fills the right end with newly drawn laws.
	 */
	advanceLawRow(): void {
		const target = lawRowSize(this.players.length);
		const expirationCount = lawExpirationSlotCount(target);

		this.transaction(this.text('Avança la fila de lleis', 'Advance the law row'), () => {
			const remaining: Array<LawRef> = [];
			for (const ref of this.laws) {
				if (ref.slot < expirationCount) {
					this.discards.law.push({ uid: ref.uid, cardId: ref.cardId });
				} else {
					remaining.push(ref);
				}
			}
			this.laws = remaining.sort((a, b) => a.slot - b.slot);
			this.fillLawRow(target);
		});
	}

	/**
	 * Compacts the laws to the left and fills the row to `target`, discarding any excess
	 * from the right if the row shrank. New laws are added on the right end.
	 */
	private fillLawRow(target: number): void {
		const sorted = [...this.laws].sort((a, b) => a.slot - b.slot);
		const kept = sorted
			.slice(0, target)
			.map((ref, index) => ({ uid: ref.uid, cardId: ref.cardId, slot: index }));
		for (const ref of sorted.slice(target)) {
			this.discards.law.push({ uid: ref.uid, cardId: ref.cardId });
		}

		const missing = Math.max(0, target - kept.length);
		const drawn = this.drawFromDeck('law', missing).map((ref, offset) => ({
			uid: ref.uid,
			cardId: ref.cardId,
			slot: kept.length + offset
		}));
		this.laws = [...kept, ...drawn];
	}

	/**
	 * Resolves a vote on a law from the laws row. Every member of the kingdom spends the
	 * power and favour committed, and the law either joins the kingdom's cards or is
	 * discarded. Its slot is left empty until the end of the turn. Returns whether the
	 * law passed.
	 */
	resolveLawVote(kingdomId: string, lawUid: string, votes: Array<LawVote>): boolean {
		const kingdom = this.kingdoms.find((candidate) => candidate.id === kingdomId);
		const index = this.laws.findIndex((ref) => ref.uid === lawUid);
		const ref = index >= 0 ? this.laws[index] : null;
		const card = ref ? this.cardOf(ref) : null;
		if (!kingdom || !ref || !card) return false;

		const totals = { for: 0, against: 0 };
		const kingdomVotes = votes.flatMap((vote) => {
			const player = this.players.find(
				(candidate) => candidate.id === vote.playerId && candidate.kingdomId === kingdomId
			);
			if (!player) return [];

			return [
				{
					...vote,
					power: Math.max(0, Math.min(Math.round(vote.power), player.resources.power)),
					favour: Math.max(0, Math.min(Math.round(vote.favour), player.resources.favour))
				}
			];
		});
		for (const vote of kingdomVotes) {
			totals[vote.side] += lawVoteWeight(vote);
		}
		const passed = totals.for > totals.against;

		this.transaction(
			this.text(
				`${card.title}: ${passed ? "s'aprova" : 'es descarta'}`,
				`${card.title}: ${passed ? 'passes' : 'is discarded'}`
			),
			() => {
				this.laws.splice(index, 1);
				for (const vote of kingdomVotes) {
					const player = this.players.find((candidate) => candidate.id === vote.playerId);
					if (!player) continue;

					player.resources.power -= vote.power;
					player.resources.favour -= vote.favour;
				}

				if (passed) kingdom.cards.push({ uid: ref.uid, cardId: ref.cardId });
				else this.discards[deckIdOf(card)].push({ uid: ref.uid, cardId: ref.cardId });
			}
		);

		return passed;
	}

	/**
	 * Prepares a market row as the rules describe: one asset per player, drawn
	 * from the shared asset deck. Cards already on the market are discarded, as
	 * they are at the start of a turn.
	 */
	refillMarket(): void {
		const rowSize = this.players.length;

		this.transaction(this.text('Reomple el mercat', 'Refill the market'), () => {
			for (const ref of this.market) {
				const card = this.cardOf(ref);
				if (card) this.discards[deckIdOf(card)].push(ref);
			}
			this.market = [];

			// Drawing through the deck helper recycles the discards once the asset pile runs out.
			this.market.push(...this.drawFromDeck('asset', rowSize));
		});
	}

	// Offices

	/**
	 * Moves an office between a kingdom and its players. Offices never leave the
	 * kingdom they belong to: dropping one onto a player of another kingdom assigns
	 * that kingdom's copy of the office instead.
	 */
	private moveOffice(source: Zone, target: Zone, uid?: string): void {
		if (!isOfficeZone(source) || !isOfficeZone(target)) return;

		const sourceOffices = this.officesIn(source);
		if (!sourceOffices) return;

		const index = sourceOffices.findIndex((ref) => ref.uid === uid);
		if (index < 0) return;
		const ref = sourceOffices[index];

		const card = this.cardOf(ref);
		this.transaction(
			card ? this.describeMove(card, target) : this.text('Mou un càrrec', 'Move an office'),
			() => {
				if (target.kind === 'kingdom-offices') {
					if (source.kind !== 'player-offices') return;

					// Assigned offices always return to the kingdom of their holder.
					const kingdomOffices =
						this.kingdoms.find((kingdom) => kingdom.id === this.officeKingdomId(source))?.cards ??
						null;
					if (!kingdomOffices) return;

					sourceOffices.splice(index, 1);
					kingdomOffices.push(ref);
					return;
				}

				const player = this.players.find((candidate) => candidate.id === target.playerId);
				if (!player) return;

				// Dropping an office on a kingdomless player makes them join its kingdom.
				if (!player.kingdomId) {
					const kingdomId = this.officeKingdomId(source);
					if (!kingdomId) return;
					player.kingdomId = kingdomId;
				}

				const kingdomId = player.kingdomId;
				if (!kingdomId) return;

				// Reassigning within a kingdom moves the office itself, not another copy.
				if (source.kind === 'player-offices' && this.officeKingdomId(source) === kingdomId) {
					sourceOffices.splice(index, 1);
					player.offices.push(ref);
					return;
				}

				if (player.offices.some((office) => office.cardId === ref.cardId)) return;

				const match = this.findOffice(kingdomId, ref.cardId);
				if (match) {
					match.offices.splice(match.index, 1);
					player.offices.push(match.ref);
					return;
				}

				// Fallback for an office missing from the player's kingdom.
				sourceOffices.splice(index, 1);
				player.offices.push(ref);
			}
		);
	}

	/** Finds a kingdom's copy of an office, whether in its reserve or held by a member. */
	private findOffice(
		kingdomId: string,
		cardId: string
	): { offices: Array<CardRef>; index: number; ref: CardRef } | null {
		const kingdom = this.kingdoms.find((candidate) => candidate.id === kingdomId);
		if (!kingdom) return null;

		const pools = [
			kingdom.cards,
			...this.players
				.filter((player) => player.kingdomId === kingdomId)
				.map((player) => player.offices)
		];
		for (const offices of pools) {
			const index = offices.findIndex((office) => office.cardId === cardId);
			if (index >= 0) return { offices, index, ref: offices[index] };
		}
		return null;
	}

	private officesIn(zone: Zone): Array<CardRef> | null {
		switch (zone.kind) {
			case 'kingdom-offices':
				return this.kingdoms.find((kingdom) => kingdom.id === zone.kingdomId)?.cards ?? null;
			case 'player-offices':
				return this.players.find((player) => player.id === zone.playerId)?.offices ?? null;
			default:
				return null;
		}
	}

	private officeKingdomId(zone: Zone): string | null {
		switch (zone.kind) {
			case 'kingdom-offices':
				return zone.kingdomId;
			case 'player-offices':
				return this.players.find((player) => player.id === zone.playerId)?.kingdomId ?? null;
			default:
				return null;
		}
	}

	/** Returns a player's offices to its kingdom, if it still exists. */
	private returnOffices(player: PlayerState): void {
		if (player.offices.length === 0) return;
		const kingdom = this.kingdoms.find((candidate) => candidate.id === player.kingdomId);
		if (kingdom) kingdom.cards.push(...player.offices);
		player.offices = [];
	}

	// Persistence internals

	private cardsIn(zone: Zone): Array<CardRef> | null {
		switch (zone.kind) {
			case 'hand':
				return this.players.find((player) => player.id === zone.playerId)?.hand ?? null;
			case 'laws':
				return this.laws;
			case 'market':
				return this.market;
			case 'deck':
				return this.decks[zone.deckId];
			case 'discard':
				return this.discards[zone.deckId];
			case 'kingdom-cards':
				return this.kingdoms.find((kingdom) => kingdom.id === zone.kingdomId)?.cards ?? null;
			default:
				return this.officesIn(zone);
		}
	}

	private canPlace(card: Card, target: Zone): boolean {
		switch (target.kind) {
			case 'hand': {
				if (card.type !== 'asset') return true;
				const player = this.players.find((candidate) => candidate.id === target.playerId);
				return player ? canAcquireAsset(this.heldCards(player), card.hidden) : false;
			}
			case 'laws':
				return card.type === 'law';
			case 'market':
				return card.type === 'asset';
			case 'deck':
			case 'discard':
				return deckIdOf(card) === target.deckId;
			case 'kingdom-cards':
				return true;
			case 'kingdom-offices':
			case 'player-offices':
				return card.type === 'office';
		}
	}

	private createFullDecks(): Record<DeckId, Array<CardRef>> {
		const decks = emptyDeckRecord(() => [] as Array<CardRef>);
		for (const card of cardsCatalog.all(this.locale)) {
			// Common action cards are reference cards and offices belong to kingdoms,
			// so neither type is drawn from a deck.
			if (card.type === 'common' || card.type === 'office') continue;
			for (let copy = 0; copy < card.copies; copy += 1) {
				decks[deckIdOf(card)].push({ uid: makeUid(), cardId: card.id });
			}
		}
		for (const deckId of deckIds) {
			shuffle(decks[deckId]);
		}
		return decks;
	}

	private toSnapshot(): SimulatorSnapshot {
		const cardIds = (refs: Array<CardRef>) => refs.map((ref) => ref.cardId);

		return {
			version: snapshotVersion,
			turn: this.turn,
			players: this.players.map((player) => {
				const plan = this.planOf(player);
				return {
					id: player.id,
					name: player.name,
					kingdomId: player.kingdomId,
					resources: { ...player.resources },
					hand: cardIds(player.hand),
					offices: cardIds(player.offices),
					plan: {
						actions: plan.actions.map((capability) => capability.key),
						secrets: plan.secrets.map((capability) => capability.key),
						confirmed: plan.confirmed,
						inputs: { ...player.plan.inputs }
					},
					vigilance: player.vigilance,
					acquisitions: player.acquisitions.map((acquisition) => ({ ...acquisition })),
					contribution: { ...player.contribution },
					plannedSpend: { ...player.plannedSpend },
					crisisPayments: { ...player.crisisPayments }
				};
			}),
			kingdoms: this.kingdoms.map((kingdom) => {
				const crisisRef = kingdom.crisisDifficulty
					? kingdom.cards.find((ref) => ref.uid === kingdom.crisisDifficulty?.cardUid)
					: undefined;
				return {
					id: kingdom.id,
					name: kingdom.name,
					stats: { ...kingdom.stats },
					crisisDefense: kingdom.crisisDefense,
					crisisPaid: kingdom.crisisPaid,
					crisisDifficulty:
						crisisRef && kingdom.crisisDifficulty
							? {
									cardId: crisisRef.cardId,
									value: kingdom.crisisDifficulty.value,
									tokens: kingdom.crisisDifficulty.tokens.map((token) => ({ ...token }))
								}
							: undefined,
					crisisBag: { ...kingdom.crisisBag },
					crisesResolved: kingdom.crisesResolved,
					cards: cardIds(kingdom.cards),
					fate: cardIds(kingdom.fateDeck)
				};
			}),
			laws: cardIds(this.laws),
			lawSlots: this.laws.map((ref) => ref.slot),
			market: cardIds(this.market),
			decks: emptyDeckRecord((deckId) => cardIds(this.decks[deckId])),
			discards: emptyDeckRecord((deckId) => cardIds(this.discards[deckId])),
			turnOrder: [...this.turnOrder],
			resolution: { ...this.resolution },
			production: {
				distributions: Object.fromEntries(
					Object.entries(this.production.distributions).map(([key, distribution]) => [
						key,
						{
							extras: [...distribution.extras],
							privilege: distribution.privilege,
							applied: distribution.applied
						}
					])
				),
				independent: Object.fromEntries(
					Object.entries(this.production.independent).map(([playerId, resources]) => [
						playerId,
						[...resources]
					])
				),
				independentApplied: this.production.independentApplied
			}
		};
	}

	private restore(value: unknown): void {
		const snapshot = asObject(value);
		const version = asNumber(snapshot?.version, 0);
		if (!snapshot || version < oldestSnapshotVersion || version > snapshotVersion) return;

		this.turn = clamp(asNumber(snapshot.turn, minTurn), minTurn, maxTurn);
		/** Snapshots older than the crisis token rework hold tokens that no longer exist. */
		const legacyTokens = version < crisisTokensVersion;
		/** Older snapshots changed their bag every turn and kept no crisis count. */
		const legacyBags = version < crisisBagVersion;

		const usedKingdomIds = new SvelteSet<string>();
		const kingdoms: Array<KingdomState> = [];
		/** Kingdoms from older snapshots, which are dealt a fate deck once the piles are restored. */
		const kingdomsWithoutFate: Array<KingdomState> = [];
		/** Fixed crisis difficulties read from the snapshot, keyed by kingdom id. */
		const storedDifficulties = new SvelteMap<
			string,
			{ cardId: string; value: number; tokens: Array<DrawnCrisisToken> }
		>();
		if (Array.isArray(snapshot.kingdoms)) {
			for (const raw of snapshot.kingdoms) {
				const record = asObject(raw);
				if (!record) continue;
				const bag = normalizeCrisisBag(record.crisisBag, legacyTokens);
				// Older snapshots faced about one crisis every two turns.
				const crisesResolved = legacyBags
					? Math.floor(this.turn / 2)
					: Math.max(0, Math.round(asNumber(record.crisesResolved, 0)));
				const kingdom: KingdomState = {
					id: uniqueId(record.id, usedKingdomIds),
					name:
						typeof record.name === 'string' && record.name
							? record.name
							: nextKingdomName(kingdoms, this.locale),
					stats: normalizeStats(record.stats),
					crisisDefense: normalizeCrisisDefense(record.crisisDefense),
					crisisPaid: record.crisisPaid === true,
					crisisDifficulty: null,
					// Snapshots from older versions kept no bag, so they start from the first crisis.
					crisisBag: bag ?? crisisBagForCrisis(crisesResolved + 1),
					crisesResolved,
					// New snapshots store a general card list; older ones only kept the
					// kingdom's unassigned offices, and the earliest had no offices at all.
					cards: Array.isArray(record.cards)
						? normalizeRefs(record.cards, this.locale)
						: Array.isArray(record.offices)
							? normalizeRefs(record.offices, this.locale, 'office')
							: createOfficeRefs(this.locale),
					fateDeck: Array.isArray(record.fate)
						? normalizeRefs(record.fate, this.locale, undefined, isFateCard)
						: []
				};
				// Difficulties of older snapshots were drawn from a different token set.
				const stored = legacyTokens ? null : normalizeCrisisDifficulty(record.crisisDifficulty);
				if (stored) storedDifficulties.set(kingdom.id, stored);
				if (!Array.isArray(record.fate)) kingdomsWithoutFate.push(kingdom);
				kingdoms.push(kingdom);
			}
		}
		this.kingdoms = kingdoms;

		const usedPlayerIds = new SvelteSet<string>();
		const players: Array<PlayerState> = [];
		if (Array.isArray(snapshot.players)) {
			for (const raw of snapshot.players) {
				const record = asObject(raw);
				if (!record) continue;
				const kingdomId =
					typeof record.kingdomId === 'string' && usedKingdomIds.has(record.kingdomId)
						? record.kingdomId
						: null;
				players.push({
					id: uniqueId(record.id, usedPlayerIds),
					name:
						typeof record.name === 'string' && record.name
							? record.name
							: nextPlayerName(players, this.locale),
					kingdomId,
					resources: normalizeResources(record.resources),
					hand: normalizeRefs(record.hand, this.locale),
					offices: kingdomId === null ? [] : normalizeRefs(record.offices, this.locale, 'office'),
					plan: normalizePlan(record.plan),
					vigilance: Math.max(0, Math.round(asNumber(record.vigilance, 0))),
					acquisitions: normalizeAcquisitions(record.acquisitions),
					contribution: normalizeContribution(record.contribution),
					plannedSpend: normalizeContribution(record.plannedSpend),
					crisisPayments: normalizeCrisisPayments(record.crisisPayments)
				});
			}
		}
		this.players = players;

		const playerIds = new SvelteSet(players.map((player) => player.id));
		const turnOrder = Array.isArray(snapshot.turnOrder) ? snapshot.turnOrder : [];
		this.turnOrder = uniqueStrings(turnOrder).filter((id) => playerIds.has(id));
		// The list holds every player, so those missing from older snapshots join it at the end.
		for (const player of players) {
			if (!this.turnOrder.includes(player.id)) this.turnOrder.push(player.id);
		}

		this.laws = normalizeLawRefs(snapshot.laws, snapshot.lawSlots, this.locale);
		this.market = normalizeRefs(snapshot.market, this.locale, 'asset');

		this.decks = normalizeDeckRefs(snapshot.decks, this.locale);
		this.discards = normalizeDeckRefs(snapshot.discards, this.locale);

		this.resolution = normalizeResolution(snapshot.resolution);
		this.production = normalizeProduction(snapshot.production);

		for (const kingdom of kingdomsWithoutFate) kingdom.fateDeck = this.drawFateDeck();

		for (const kingdom of this.kingdoms) {
			const stored = storedDifficulties.get(kingdom.id);
			const ref = stored
				? kingdom.cards.find(
						(candidate) =>
							candidate.cardId === stored.cardId && this.cardOf(candidate)?.type === 'crisis'
					)
				: undefined;
			if (!ref || !stored) {
				// The crisis the difficulty was drawn for is gone, so its tokens are back in the bag.
				if (stored) {
					returnToCrisisBag(
						kingdom.crisisBag,
						stored.tokens.map((token) => token.id)
					);
				}
				continue;
			}
			kingdom.crisisDifficulty = {
				cardUid: ref.uid,
				value: stored.value,
				tokens: stored.tokens.map((token) => ({ ...token }))
			};
		}
		// Snapshots from older versions keep no bag, so their revealed crisis is drawn now.
		this.fixCrisisDifficulties();
	}
}
