/**
 * The plot resolution deck.
 *
 * Every card states, for each difference level, whether the plot succeeds and whether it is
 * detected. Resolving a plot is therefore a single lookup: draw a card, find the row that
 * matches the actor's difference, and read the two outcomes from it.
 *
 * The deck is built so that, at every level, the marginal probability of success (and of
 * evasion) follows the doubling curve. With 64 cards the marginals are exact. The two outcomes
 * are independent up to a single card of rounding, and every level keeps all four combinations
 * of success and detection possible, so no difference level rules out a clean success or a
 * complete failure.
 */

/** The difference levels a plot test can produce, after clamping the raw difference. */
export const plotDifferences = [-3, -2, -1, 0, 1, 2, 3] as const;

export type PlotDifference = (typeof plotDifferences)[number];

/** Number of cards in the plot resolution deck. */
export const plotDeckSize = 64;

/**
 * Favourable outcomes out of 16 at each difference level: the doubling curve, in which every
 * point of difference halves the probability of the unfavourable outcome.
 */
const favourablePer16 = [1, 2, 4, 8, 12, 14, 15] as const;

/** The outcome of a plot test against a single actor. */
export interface PlotOutcome {
	/** Whether the plot succeeds against the actor. */
	readonly success: boolean;
	/** Whether the actor detects the plot. */
	readonly detected: boolean;
}

/** The outcomes of a single card, one per difference level, in `plotDifferences` order. */
export type PlotResolutionCard = ReadonlyArray<PlotOutcome>;

/**
 * Distributes the given counts as evenly as possible along the resulting sequence, so that
 * consecutive cards mix outcomes instead of grouping them.
 */
function distribute(counts: ReadonlyArray<number>): Array<number> {
	const items: Array<{ kind: number; phase: number }> = [];
	counts.forEach((count, kind) => {
		for (let index = 0; index < count; index++) {
			items.push({ kind, phase: (index + 0.5) / count });
		}
	});
	items.sort((a, b) => a.phase - b.phase || a.kind - b.kind);
	return items.map((item) => item.kind);
}

/** The four combinations of a plot test, indexed the same way as the counts passed to `distribute`. */
const combinations = [
	{ success: true, detected: false }, // succeeds and passes unnoticed
	{ success: true, detected: true }, // succeeds but is seen
	{ success: false, detected: false }, // fails but passes unnoticed
	{ success: false, detected: true } // fails and is seen
] as const;

function buildLevel(favourable: number): ReadonlyArray<PlotOutcome> {
	// Success and evasion share the same curve, so they have the same number of favourable cards.
	const favourableCount = (favourable * plotDeckSize) / 16;

	// Cards where both checks are favourable: independent to the nearest card. On a 64-card deck
	// that rounding alone leaves one combination out at the extreme levels, so every level is also
	// guaranteed at least one clean success and one complete failure, which keeps all four
	// combinations possible without disturbing the marginals.
	const both = Math.min(
		favourableCount,
		Math.max(
			1,
			Math.round((favourableCount * favourableCount) / plotDeckSize),
			2 * favourableCount + 1 - plotDeckSize
		)
	);

	const counts = [
		both,
		favourableCount - both,
		favourableCount - both,
		plotDeckSize - 2 * favourableCount + both
	];
	return distribute(counts).map((kind) => combinations[kind]);
}

/** The plot resolution cards, in a fixed order. Shuffle the deck before playing. */
export const plotResolutionCards: ReadonlyArray<PlotResolutionCard> = (() => {
	const levels = favourablePer16.map(buildLevel);
	return Array.from({ length: plotDeckSize }, (_, index) =>
		levels.map((outcomes) => outcomes[index])
	);
})();
