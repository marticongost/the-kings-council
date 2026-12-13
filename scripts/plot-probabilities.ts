/**
 * Prints the odds of the plot resolution system, read straight from the deck.
 *
 * Run with `npm run plot-probabilities`. Covers:
 * - the composition of the deck and the odds per difference level
 * - plots aimed at one or more players, where a single card resolves both checks
 * - plots aimed at a whole kingdom, where the defence is pooled but detection is per member
 */

import {
	plotDeckSize,
	plotDifferences,
	plotResolutionCards,
	type PlotOutcome
} from '../src/lib/plot-cards.ts';
import {
	defaultOptions,
	kingdomScenarios,
	type KingdomScenario,
	type PlotProbabilitiesOptions
} from './plot-probabilities.config.ts';

// ---------------------------------------------------------------------------
// Odds, read from the deck
// ---------------------------------------------------------------------------

const minDifference = plotDifferences[0];
const maxDifference = plotDifferences[plotDifferences.length - 1];

/** Caps the difference to the range where the deck defines distinct outcomes. */
function clampDifference(difference: number): number {
	return Math.max(minDifference, Math.min(maxDifference, difference));
}

/** Fraction of the deck whose card meets the predicate at the given difference level. */
function deckShare(difference: number, matches: (outcome: PlotOutcome) => boolean): number {
	const level = clampDifference(difference) - minDifference;
	const count = plotResolutionCards.filter((card) => matches(card[level])).length;
	return count / plotDeckSize;
}

/** P(the plot succeeds) against a target with the given difference. */
const successProbability = (difference: number): number =>
	deckShare(difference, (outcome) => outcome.success);

/** P(the target does not detect the plot). */
const evasionProbability = (difference: number): number =>
	deckShare(difference, (outcome) => !outcome.detected);

/** P(the target detects the plot). */
const detectionProbability = (difference: number): number => 1 - evasionProbability(difference);

/** P(a single card both succeeds and stays unnoticed). */
const cleanProbability = (difference: number): number =>
	deckShare(difference, (outcome) => outcome.success && !outcome.detected);

// ---------------------------------------------------------------------------
// Formatting
// ---------------------------------------------------------------------------

function percent(value: number): string {
	return `${(value * 100).toFixed(1)}%`;
}

function signed(value: number): string {
	return value > 0 ? `+${value}` : String(value);
}

function table(header: ReadonlyArray<string>, rows: ReadonlyArray<ReadonlyArray<string>>): string {
	const lines = [
		`| ${header.join(' | ')} |`,
		`| ${header.map((_, index) => (index === 0 ? '---' : '---:')).join(' | ')} |`
	];
	for (const row of rows) {
		lines.push(`| ${row.join(' | ')} |`);
	}
	lines.push('');
	return lines.join('\n');
}

function formatDeckComposition(): string {
	const rows = plotDifferences.map((difference) => {
		const level = difference - minDifference;
		const cells = (success: number, detected: number) =>
			plotResolutionCards.filter((card) => {
				const outcome = card[level];
				return (outcome.success ? 1 : 0) === success && (outcome.detected ? 1 : 0) === detected;
			}).length;

		return [
			signed(difference),
			String(cells(1, 0)),
			String(cells(1, 1)),
			String(cells(0, 0)),
			String(cells(0, 1)),
			percent(successProbability(difference)),
			percent(detectionProbability(difference))
		];
	});

	return (
		'### Deck composition\n\n' +
		table(
			[
				'Diferència',
				'Èxit i invisible',
				'Èxit i detectat',
				'Fracàs i invisible',
				'Fracàs i detectat',
				'P(èxit)',
				'P(detecció)'
			],
			rows
		)
	);
}

function formatSingleTargetGrid(options: PlotProbabilitiesOptions): string {
	const header = [
		'Intrigue \\ Vigilance',
		...Array.from({ length: options.maxVigilance + 1 }, (_, vigilance) => String(vigilance))
	];
	const rows: Array<Array<string>> = [];

	for (let intrigue = 1; intrigue <= options.maxIntrigue; intrigue += 1) {
		const row = [String(intrigue)];
		for (let vigilance = 0; vigilance <= options.maxVigilance; vigilance += 1) {
			const difference = clampDifference(intrigue - vigilance);
			row.push(
				`${percent(successProbability(difference))} / ${percent(evasionProbability(difference))} / ${percent(cleanProbability(difference))}`
			);
		}
		rows.push(row);
	}

	return (
		'### Contra jugadors: `d = intrigue - vigilance`\n\n' +
		'Each cell is `P(success) / P(not detected) / P(clean success)`, all from the same card.\n\n' +
		table(header, rows)
	);
}

function formatKingdomScenario(
	scenario: KingdomScenario,
	options: PlotProbabilitiesOptions
): string {
	const members = scenario.vigilances.length;
	const total = scenario.vigilances.reduce((sum, vigilance) => sum + vigilance, 0);
	const defence = Math.floor(total / members);

	const rows: Array<Array<string>> = [];
	for (let intrigue = 1; intrigue <= options.maxIntrigue; intrigue += 1) {
		const difference = clampDifference(intrigue - defence);
		const nobodyDetects = scenario.vigilances.reduce(
			(product, vigilance) => product * evasionProbability(intrigue - vigilance),
			1
		);
		const expectedWitnesses = scenario.vigilances.reduce(
			(sum, vigilance) => sum + detectionProbability(intrigue - vigilance),
			0
		);

		rows.push([
			String(intrigue),
			signed(difference),
			percent(successProbability(difference)),
			percent(nobodyDetects),
			percent(successProbability(difference) * nobodyDetects),
			expectedWitnesses.toFixed(2)
		]);
	}

	return (
		`#### ${scenario.title}\n\n` +
		`Defensa del regne: \`floor(${total} / ${members}) = ${defence}\`.\n\n` +
		table(
			['Intrigue', 'd', 'P(èxit)', 'P(ningú no detecta)', 'P(èxit invisible)', 'E[testimonis]'],
			rows
		)
	);
}

// ---------------------------------------------------------------------------
// CLI
// ---------------------------------------------------------------------------

function printUsage(): void {
	console.log(`Usage: node scripts/plot-probabilities.ts [options]

Options:
  --max-intrigue <n>   Highest intrigue to tabulate (default: ${defaultOptions.maxIntrigue})
  --max-vigilance <n>  Highest vigilance to tabulate (default: ${defaultOptions.maxVigilance})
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

function parseOptions(argv: ReadonlyArray<string>): PlotProbabilitiesOptions {
	const options = { ...defaultOptions };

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

	console.log(
		'The deck is capped to `-3..+3`, so no difference guarantees success, failure, detection or' +
			' cover: every level keeps all four combinations possible.\n'
	);
	console.log(formatDeckComposition());
	console.log(formatSingleTargetGrid(options));

	console.log('### Contra el regne\n');
	console.log(
		'The kingdom pools its defence (average vigilance, rounded down), so every member contributes' +
			' to blocking the plot. Detection is still resolved per member, so a single witness is' +
			' enough to uncover it.\n'
	);
	for (const scenario of kingdomScenarios) {
		console.log(formatKingdomScenario(scenario, options));
	}
}

main();
