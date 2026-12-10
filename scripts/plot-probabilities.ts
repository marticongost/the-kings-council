import plotBag, { type PlotToken } from './plot-probabilities.config.ts';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface OutcomeProbabilities {
	/** The conspirator's token requirement is met. */
	readonly succeeds: number;
	/** The defender's evasion check succeeds. */
	readonly undetected: number;
	/** The plot succeeds and stays undetected (independent checks). */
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

/**
 * P(success) for `difference = intrigue - vigilance`.
 *
 * The same check is used for the conspirator's success and each defender's evasion:
 * the drawn token's requirement is met when `difference >= requirement`.
 */
function successProbability(difference: number, bag: ReadonlyArray<PlotToken>): number {
	const successes = bag.reduce(
		(total, token) => total + (difference >= token.requirement ? token.count : 0),
		0
	);
	return successes / totalTokens(bag);
}

function probabilities(
	intrigue: number,
	vigilance: number,
	bag: ReadonlyArray<PlotToken>
): OutcomeProbabilities {
	const success = successProbability(intrigue - vigilance, bag);

	return {
		succeeds: success,
		undetected: success,
		succeedsUndetected: success * success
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
	const lines = ['### Plot bag', '', '| Success line | Copies |', '| --- | ---: |'];

	for (const token of bag) {
		lines.push(`| ${token.id} | ${token.count} |`);
	}

	lines.push(`| **Total** | **${totalTokens(bag)}** |`, '');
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
		const success = successProbability(difference, plotBag);
		lines.push(
			`| ${signed(difference)} | ${percent(success)} | ${percent(success)} | ${percent(success * success)} |`
		);
	}

	lines.push('');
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
		'- Every check uses the same `d = intrigue - vigilance` against the token requirement `R`.\n' +
			'- Conspirator: if `d >= R`, the plot succeeds.\n' +
			'- Each defender: if `d >= R`, the plot evades detection; if not, the defender detects.\n' +
			'- Example: at `d = +2`, both checks need `+2 or higher`. The conspirator passing means the plot succeeds; a defender passing means the plot evades that defender.\n' +
			'- Each draw is a single token, returned to the bag afterwards.\n' +
			'- Success and evasion are independent draws, so `P(clean) = P(success) * P(evasion)`.\n'
	);
	console.log(
		'**Same check:** `P(success) = P(evasion)` by construction, so `P(not detected) = P(success)`.\n'
	);
	console.log(
		'**Range:** exact for `d = -3` to `+3`; the 16-token bag reaches 0% at `d = -4` and 100% at `d = +4`.\n'
	);
	console.log(
		'**Multiple actors:** each target uses its own `d`; each defender draws its own evasion token, so a spy evades independently of the target.\n'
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
