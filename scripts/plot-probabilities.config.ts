/**
 * Composition of the self-describing plot bag used by `plot-probabilities.ts`.
 *
 * Each actor draws one token and compares `d = intrigue - vigilance` with both thresholds:
 * - if `d >= success`, the plot succeeds against that actor
 * - if `d >= evasion`, that actor does not detect the plot
 *
 * The thresholds are paired so that each one keeps the previous bag's marginal
 * distribution while the two checks behave like independent draws, as closely as a
 * 16-token bag allows.
 */
export interface PlotToken {
	/** Minimum `intrigue - vigilance` for the plot to succeed against the actor. */
	readonly success: number;
	/** Minimum `intrigue - vigilance` for the actor to evade detection. */
	readonly evasion: number;
	readonly count: number;
}

const plotBag: ReadonlyArray<PlotToken> = [
	{ success: -3, evasion: -1, count: 1 },
	{ success: -2, evasion: 0, count: 1 },
	{ success: -1, evasion: 1, count: 1 },
	{ success: -1, evasion: 4, count: 1 },
	{ success: 0, evasion: -1, count: 1 },
	{ success: 0, evasion: 0, count: 1 },
	{ success: 0, evasion: 1, count: 1 },
	{ success: 0, evasion: 3, count: 1 },
	{ success: 1, evasion: -2, count: 1 },
	{ success: 1, evasion: 0, count: 1 },
	{ success: 1, evasion: 1, count: 1 },
	{ success: 1, evasion: 2, count: 1 },
	{ success: 2, evasion: -3, count: 1 },
	{ success: 2, evasion: 0, count: 1 },
	{ success: 3, evasion: 1, count: 1 },
	{ success: 4, evasion: 2, count: 1 }
];

export default plotBag;
