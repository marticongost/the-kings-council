import plotBag, { type PlotToken } from './plot-probabilities.config.ts';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface OutcomeProbabilities {
	/** The actor's success threshold is met. */
	readonly succeeds: number;
	/** The actor's evasion threshold is met. */
	readonly undetected: number;
	/** The same token meets both thresholds. */
	readonly succeedsUndetected: number;
}

interface Options {
	readonly maxIntrigue: number;
	readonly maxVigilance: number;
}

interface ResultGrid {
	readonly maxIntrigue: number;
	readonly maxVigilance: number;
	/** Indexed by `intrigue - 1` and `vigilance`. */
	readonly values: ReadonlyArray<ReadonlyArray<OutcomeProbabilities>>;
}

// ---------------------------------------------------------------------------
// Bag helpers
// ---------------------------------------------------------------------------

function totalTokens(bag: ReadonlyArray<PlotToken>): number {
	return bag.reduce((total, token) => total + token.count, 0);
}

const MIN_DIFFERENCE = -3;
const MAX_DIFFERENCE = 3;

/** Caps the difference to the range where the bag defines distinct outcomes. */
function clampDifference(difference: number): number {
	return Math.max(MIN_DIFFERENCE, Math.min(MAX_DIFFERENCE, difference));
}

function thresholdProbability(
	difference: number,
	bag: ReadonlyArray<PlotToken>,
	threshold: (token: PlotToken) => number
): number {
	const matches = bag.reduce(
		(total, token) => total + (difference >= threshold(token) ? token.count : 0),
		0
	);
	return matches / totalTokens(bag);
}

/** P(the plot succeeds) for an effective difference. */
function successProbability(difference: number, bag: ReadonlyArray<PlotToken>): number {
	return thresholdProbability(difference, bag, (token) => token.success);
}

/** P(the actor does not detect the plot) for an effective difference. */
function evasionProbability(difference: number, bag: ReadonlyArray<PlotToken>): number {
	return thresholdProbability(difference, bag, (token) => token.evasion);
}

/** P(the same token succeeds and evades detection). */
function cleanSuccessProbability(difference: number, bag: ReadonlyArray<PlotToken>): number {
	const matches = bag.reduce(
		(total, token) =>
			total + (difference >= token.success && difference >= token.evasion ? token.count : 0),
		0
	);
	return matches / totalTokens(bag);
}

function probabilities(
	intrigue: number,
	vigilance: number,
	bag: ReadonlyArray<PlotToken>
): OutcomeProbabilities {
	const difference = clampDifference(intrigue - vigilance);

	return {
		succeeds: successProbability(difference, bag),
		undetected: evasionProbability(difference, bag),
		succeedsUndetected: cleanSuccessProbability(difference, bag)
	};
}

// ---------------------------------------------------------------------------
// Output
// ---------------------------------------------------------------------------

function percent(value: number): string {
	return `${(value * 100).toFixed(1)}%`;
}

function signed(value: number): string {
	return value > 0 ? `+${value}` : String(value);
}

function formatBag(bag: ReadonlyArray<PlotToken>): string {
	const lines = ['### Plot bag', '', '| Success | Evasion | Copies |', '| ---: | ---: | ---: |'];

	for (const token of bag) {
		lines.push(
			`| ${signed(token.success)} or higher | ${signed(token.evasion)} or higher | ${token.count} |`
		);
	}

	lines.push(`| **Total** | | **${totalTokens(bag)}** |`, '');
	return lines.join('\n');
}

function formatTable(
	title: string,
	grid: ResultGrid,
	pick: (probabilities: OutcomeProbabilities) => number
): string {
	const lines = [`### ${title}`, ''];
	const header = [
		'Intrigue \\ Vigilance',
		...Array.from({ length: grid.maxVigilance + 1 }, (_, vigilance) => String(vigilance))
	];

	lines.push(`| ${header.join(' | ')} |`);
	lines.push(`| ${header.map(() => '---').join(' | ')} |`);

	for (let intrigue = 1; intrigue <= grid.maxIntrigue; intrigue += 1) {
		const cells = [String(intrigue)];

		for (let vigilance = 0; vigilance <= grid.maxVigilance; vigilance += 1) {
			cells.push(percent(pick(grid.values[intrigue - 1][vigilance])));
		}

		lines.push(`| ${cells.join(' | ')} |`);
	}

	lines.push('');
	return lines.join('\n');
}

function formatDifferenceTable(grid: ResultGrid): string {
	const lines = [
		'### By difference',
		'',
		'| Intrigue - vigilance | P(success) | P(not detected) | P(clean success) |',
		'| ---: | ---: | ---: | ---: |'
	];

	const minDifference = 1 - grid.maxVigilance;
	const maxDifference = grid.maxIntrigue;

	for (let difference = minDifference; difference <= maxDifference; difference += 1) {
		const effectiveDifference = clampDifference(difference);
		const success = successProbability(effectiveDifference, plotBag);
		const evasion = evasionProbability(effectiveDifference, plotBag);
		const clean = cleanSuccessProbability(effectiveDifference, plotBag);
		lines.push(
			`| ${signed(difference)} | ${percent(success)} | ${percent(evasion)} | ${percent(clean)} |`
		);
	}

	lines.push('', 'Differences outside `-3..+3` are capped to the nearest bound.', '');
	return lines.join('\n');
}

function computeGrid(options: Options, bag: ReadonlyArray<PlotToken>): ResultGrid {
	const values: Array<Array<OutcomeProbabilities>> = [];

	for (let intrigue = 1; intrigue <= options.maxIntrigue; intrigue += 1) {
		const row: Array<OutcomeProbabilities> = [];

		for (let vigilance = 0; vigilance <= options.maxVigilance; vigilance += 1) {
			row.push(probabilities(intrigue, vigilance, bag));
		}

		values.push(row);
	}

	return {
		maxIntrigue: options.maxIntrigue,
		maxVigilance: options.maxVigilance,
		values
	};
}

function printUsage(): void {
	console.log(`Usage: node scripts/plot-probabilities.ts [options]

Options:
  --max-intrigue <n>   Highest intrigue to tabulate (default: 6)
  --max-vigilance <n>  Highest vigilance to tabulate (default: 6)
  --help               Show this message`);
}

function parseNonNegativeInteger(flag: string, raw: string | undefined): number {
	if (raw === undefined) throw new Error(`Missing value for ${flag}`);
	const value = Number(raw);
	if (!Number.isInteger(value) || value < 0) {
		throw new Error(`${flag} expects a non-negative integer, got "${raw}"`);
	}
	return value;
}

function parseOptions(argv: ReadonlyArray<string>): Options {
	const options = {
		maxIntrigue: 6,
		maxVigilance: 6
	};

	for (let index = 0; index < argv.length; index += 1) {
		switch (argv[index]) {
			case '--max-intrigue':
				options.maxIntrigue = parseNonNegativeInteger('--max-intrigue', argv[++index]);
				break;
			case '--max-vigilance':
				options.maxVigilance = parseNonNegativeInteger('--max-vigilance', argv[++index]);
				break;
			case '--help':
				printUsage();
				process.exit(0);
				break;
			default:
				throw new Error(`Unknown option "${argv[index]}"`);
		}
	}

	return options;
}

function main(): void {
	const options = parseOptions(process.argv.slice(2));
	const grid = computeGrid(options, plotBag);

	console.log(formatBag(plotBag));
	console.log('**Resolution:** `d = intrigue - vigilance`.\n');
	console.log(
		'- Each target (and the spy, if involved) draws one token and compares `d` with both thresholds.\n' +
			'- Success: if `d >= success`, the plot succeeds against that actor.\n' +
			'- Evasion: if `d >= evasion`, that actor does not detect the plot; otherwise it does.\n' +
			'- The same draw resolves both checks for that actor; `P(clean success)` is read from the tokens themselves.\n' +
			'- Each token is returned to the bag afterwards, so different actors draw independently.\n' +
			'- The two thresholds have the same marginal distribution, so `P(success) = P(evasion)`.\n' +
			'- The difference is capped to `-3..+3`, so at least 6.25% of the outcomes go against the expected side.\n'
	);
	console.log(
		'**Range:** `d` is capped to `-3..+3`; at both caps, success/evasion is 93.75% and the opposite outcome has a 6.25% chance.\n'
	);
	console.log(
		'**Multiple actors:** each target uses its own `d` and its own token, so success and detection are independent across actors. The spy is the exception: if the plot fails against the spy, it fails against every non-exempt target.\n'
	);

	console.log(formatTable('P(plot succeeds)', grid, (probabilities) => probabilities.succeeds));
	console.log(
		formatTable('P(plot is not detected)', grid, (probabilities) => probabilities.undetected)
	);
	console.log(
		formatTable(
			'P(plot succeeds and is not detected)',
			grid,
			(probabilities) => probabilities.succeedsUndetected
		)
	);
	console.log(formatDifferenceTable(grid));
}

main();
