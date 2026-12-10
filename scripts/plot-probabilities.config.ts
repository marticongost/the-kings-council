/**
 * Composition of the self-describing plot bag used by `plot-probabilities.ts`.
 *
 * Every check uses the same `d = intrigue - vigilance` and the token's requirement `R`:
 * - the conspirator's token checks for plot success (`d >= R`)
 * - each defender's token checks for evasion (`d >= R`); if it fails, the defender detects
 */
export interface PlotToken {
	readonly id: string;
	/** Minimum `intrigue - vigilance` for the check to pass. */
	readonly requirement: number;
	readonly count: number;
}

const plotBag: ReadonlyArray<PlotToken> = [
	{ id: '0 or higher', requirement: 0, count: 4 },
	{ id: '+1 or higher', requirement: 1, count: 4 },
	{ id: '-1 or higher', requirement: -1, count: 2 },
	{ id: '+2 or higher', requirement: 2, count: 2 },
	{ id: '-2 or higher', requirement: -2, count: 1 },
	{ id: '+3 or higher', requirement: 3, count: 1 },
	{ id: '-3 or higher', requirement: -3, count: 1 },
	{ id: '+4 or higher', requirement: 4, count: 1 }
];

export default plotBag;
