import type { LocalizedText } from '#lib/i18n/localized';
import { Counter, ReadonlyCounter } from '../counter.ts';

const crisisTokensData = {
	danger1: { ca: 'Perill 1', en: 'Danger 1' },
	danger2: { ca: 'Perill 2', en: 'Danger 2' },
	danger3: { ca: 'Perill 3', en: 'Danger 3' },
	retribution: { ca: 'Retribució', en: 'Retribution' },
	challenge: { ca: 'Repte', en: 'Challenge' }
} as const satisfies Record<string, LocalizedText>;

export type CrisisTokenId = keyof typeof crisisTokensData;

export type VariableCrisisTokenId = keyof Omit<
	typeof crisisTokensData,
	'danger1' | 'danger2' | 'danger3' | 'retribution'
>;

export type VariableCrisisToken = CrisisToken & { readonly id: VariableCrisisTokenId };

export class CrisisToken {
	readonly id: CrisisTokenId;
	readonly title: LocalizedText;

	constructor(id: CrisisTokenId, title: LocalizedText) {
		this.id = id;
		this.title = title;
	}

	isVariable(): this is VariableCrisisToken {
		return this.id === 'challenge';
	}

	/** Whether the token's danger is told by its artwork, which shows one splash per point. */
	isDanger(): boolean {
		return this.id.startsWith('danger');
	}
}

const crisisTokens = {} as Record<CrisisTokenId, CrisisToken>;

for (const [id, title] of Object.entries(crisisTokensData) as Array<
	[CrisisTokenId, LocalizedText]
>) {
	crisisTokens[id] = new CrisisToken(id, title);
}

export function getCrisisTokens(): Array<CrisisToken> {
	return Object.values(crisisTokens);
}

export function getCrisisToken(id: CrisisTokenId): CrisisToken {
	return crisisTokens[id];
}

export function isCrisisTokenId(value: string): value is CrisisTokenId {
	return value in crisisTokens;
}

function makeBag(counts: Partial<Record<CrisisTokenId, number>>): ReadonlyCounter<CrisisToken> {
	const counter = new Counter<CrisisToken>();
	for (const [id, count] of Object.entries(counts)) {
		counter.add(getCrisisToken(id as CrisisTokenId), count);
	}
	return counter.readonly();
}

export const initialCrisisBag: ReadonlyCounter<CrisisToken> = makeBag({
	danger1: 5,
	danger2: 1,
	retribution: 3,
	challenge: 3
});

export interface CrisisBagChanges {
	additions: ReadonlyCounter<CrisisToken>;
	removals: ReadonlyCounter<CrisisToken>;
}

/** The crises a kingdom faces in a standard game, one per crisis card in its fate deck. */
export const maxCrises = 4;

/**
 * The changes each crisis brings to a kingdom's bag, keyed by crisis number: the changes
 * under 2 bring the bag to the composition of the second crisis, once the first one has
 * been resolved, and so on. Each one raises the expected danger by a point at four
 * members, neutral grace and an average challenge.
 */
export const perCrisisBagChanges: Record<number, CrisisBagChanges> = {
	2: {
		additions: makeBag({ danger2: 3 }),
		removals: makeBag({ danger1: 3 })
	},
	3: {
		additions: makeBag({ danger3: 2 }),
		removals: makeBag({ danger1: 1, danger2: 1 })
	},
	4: {
		additions: makeBag({ danger3: 2 }),
		removals: makeBag({ danger1: 1, danger2: 1 })
	}
};

/** How many tokens of each kind a kingdom's bag holds. */
export type CrisisBag = Partial<Record<CrisisTokenId, number>>;

/** A fresh bag, as every kingdom has before its first crisis. */
export function initialCrisisBagCounts(): CrisisBag {
	const counts: CrisisBag = {};
	for (const [token, count] of initialCrisisBag.entries()) {
		counts[token.id] = count;
	}
	return counts;
}

/** The number of tokens a bag holds. */
export function crisisBagSize(bag: CrisisBag): number {
	let total = 0;
	for (const count of Object.values(bag)) total += count ?? 0;
	return total;
}

function addToBag(bag: CrisisBag, id: CrisisTokenId, amount: number): void {
	const count = (bag[id] ?? 0) + amount;
	if (count > 0) bag[id] = count;
	else delete bag[id];
}

/** Applies the changes that bring a bag to the composition it has for the given crisis. */
export function changeCrisisBag(bag: CrisisBag, crisis: number): void {
	const changes = perCrisisBagChanges[crisis];
	if (!changes) return;

	for (const [token, count] of changes.additions.entries()) {
		addToBag(bag, token.id, count);
	}
	for (const [token, count] of changes.removals.entries()) {
		addToBag(bag, token.id, -count);
	}
}

/** A bag as it stands when a kingdom faces the given crisis, before drawing from it. */
export function crisisBagForCrisis(crisis: number): CrisisBag {
	const bag = initialCrisisBagCounts();
	for (let number = 2; number <= crisis; number += 1) changeCrisisBag(bag, number);
	return bag;
}

/** Picks a token at random, weighted by how many of each kind the bag holds. */
function randomCrisisToken(bag: CrisisBag, random: () => number): CrisisToken | undefined {
	const entries = Object.entries(bag).filter(
		(entry): entry is [CrisisTokenId, number] => (entry[1] ?? 0) > 0
	);
	if (entries.length === 0) return undefined;

	let target = random() * crisisBagSize(bag);
	for (const [id, count] of entries) {
		if (target < count) return getCrisisToken(id);
		target -= count;
	}
	// Floating point drift can leave the target past the last entry.
	return getCrisisToken(entries[entries.length - 1][0]);
}

/**
 * Draws `count` tokens at random from the bag, taking them out of it, and returns them in
 * the order they were drawn. Draws fewer when the bag holds fewer tokens.
 */
export function drawFromCrisisBag(
	bag: CrisisBag,
	count: number,
	random: () => number = Math.random
): Array<CrisisToken> {
	const drawn: Array<CrisisToken> = [];
	for (let draw = 0; draw < count; draw += 1) {
		const token = randomCrisisToken(bag, random);
		if (!token) break;
		addToBag(bag, token.id, -1);
		drawn.push(token);
	}
	return drawn;
}

/** Puts tokens back into the bag. */
export function returnToCrisisBag(bag: CrisisBag, tokens: ReadonlyArray<CrisisTokenId>): void {
	for (const id of tokens) addToBag(bag, id, 1);
}
