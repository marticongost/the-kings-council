/**
 * Scenarios tabulated by `plot-probabilities.ts`.
 *
 * The deck itself lives in `src/lib/plot-cards.ts`; this file only describes which situations
 * to print.
 */

/** Bounds of the single-target table. */
export interface PlotProbabilitiesOptions {
	readonly maxIntrigue: number;
	readonly maxVigilance: number;
}

export const defaultOptions: PlotProbabilitiesOptions = {
	maxIntrigue: 6,
	maxVigilance: 6
};

/** A kingdom to tabulate, described by the vigilance of each of its members. */
export interface KingdomScenario {
	readonly title: string;
	/** Vigilance of every kingdom member other than the conspirator. */
	readonly vigilances: ReadonlyArray<number>;
}

/**
 * Plots that target a whole kingdom pool their defence: the average vigilance, rounded down.
 * Success is resolved once against that pooled defence, but detection is resolved per member,
 * so bigger kingdoms are steadily harder to keep quiet.
 */
export const kingdomScenarios: ReadonlyArray<KingdomScenario> = [
	{ title: 'Un sol membre, vigilància 2', vigilances: [2] },
	{ title: 'Dos membres (1/0)', vigilances: [1, 0] },
	{ title: 'Tres membres homogenis, vigilància 1', vigilances: [1, 1, 1] },
	{ title: 'Quatre membres homogenis, vigilància 1', vigilances: [1, 1, 1, 1] },
	{ title: 'Quatre membres repartits (4/2/1/1)', vigilances: [4, 2, 1, 1] },
	{ title: 'Quatre membres homogenis, vigilància 2', vigilances: [2, 2, 2, 2] },
	{ title: 'Sis membres homogenis, vigilància 1', vigilances: [1, 1, 1, 1, 1, 1] },
	{ title: 'Vuit membres homogenis, vigilància 1', vigilances: [1, 1, 1, 1, 1, 1, 1, 1] }
];
