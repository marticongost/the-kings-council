/**
 * Tallies the discard bonus of every tactic, weighted by how many copies of each tactic are in
 * the deck.
 *
 * Run with `npm run discard-bonus-tally`.
 */

import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import type { TacticData } from '../src/lib/models/cards.ts';
import type { ResourceType } from '../src/lib/models/resources.ts';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const TACTICS_DIR = path.resolve(SCRIPT_DIR, '../src/lib/data/tactics');

/** Display order, matching `resourceTypes` in `src/lib/models/resources.ts`. */
const resourceOrder: ReadonlyArray<ResourceType> = [
	'prestige',
	'power',
	'intrigue',
	'strength',
	'gold',
	'faith',
	'any',
	'favour',
	'infamy'
];

interface TacticBonus {
	readonly id: string;
	readonly copies: number;
	readonly bonus: ReadonlyArray<readonly [ResourceType, number]>;
}

/** Transpiles a tactic definition and loads it without resolving its type-only imports. */
async function importTactic(filePath: string): Promise<TacticData> {
	const source = fs.readFileSync(filePath, 'utf8');
	const { outputText } = ts.transpileModule(source, {
		compilerOptions: {
			module: ts.ModuleKind.ESNext,
			target: ts.ScriptTarget.ESNext
		}
	});
	const moduleUrl = `data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`;
	const module = (await import(moduleUrl)) as { default: TacticData };
	return module.default;
}

async function loadTactics(): Promise<Array<TacticBonus>> {
	const fileNames = fs
		.readdirSync(TACTICS_DIR)
		.filter((name) => name.endsWith('.ts'))
		.sort();

	return Promise.all(
		fileNames.map(async (fileName) => {
			const id = fileName.slice(0, -'.ts'.length);
			const data = await importTactic(path.join(TACTICS_DIR, fileName));
			const copies = data.copies ?? 1;

			const bonus = Object.entries(data.discardBonus ?? {}).map(([resource, raw]) => {
				const amount = typeof raw === 'number' ? raw : Number(raw);
				if (!Number.isFinite(amount)) {
					throw new Error(`Non-numeric discard bonus on ${id}: ${resource}=${raw}`);
				}
				return [resource as ResourceType, amount] as const;
			});

			return { id, copies, bonus };
		})
	);
}

function formatTactics(entries: ReadonlyArray<{ id: string; copies: number }>): string {
	return entries
		.map(({ id, copies }) => (copies === 1 ? id : `${id} ×${copies}`))
		.sort()
		.join(', ');
}

function percent(value: number, total: number): string {
	if (total === 0) return '0.0%';
	return `${((value / total) * 100).toFixed(1)}%`;
}

async function main(): Promise<void> {
	const tactics = await loadTactics();

	const pointsByResource = new Map<ResourceType, number>();
	const tacticsByResource = new Map<ResourceType, Array<{ id: string; copies: number }>>();

	for (const { id, copies, bonus } of tactics) {
		for (const [resource, amount] of bonus) {
			const points = amount * copies;
			if (points === 0) continue;

			pointsByResource.set(resource, (pointsByResource.get(resource) ?? 0) + points);

			const entries = tacticsByResource.get(resource) ?? [];
			entries.push({ id, copies });
			tacticsByResource.set(resource, entries);
		}
	}

	const presentResources = resourceOrder.filter((resource) => pointsByResource.has(resource));
	const totalPoints = [...pointsByResource.values()].reduce((sum, points) => sum + points, 0);
	const totalCards = tactics.reduce((sum, { copies }) => sum + copies, 0);

	const lines = [
		'Discard bonus tally (weighted by copies)',
		'',
		'| Resource | Points | Share | Tactics |',
		'| --- | ---: | ---: | --- |'
	];

	for (const resource of presentResources) {
		const points = pointsByResource.get(resource) ?? 0;
		lines.push(
			`| ${resource} | ${points} | ${percent(points, totalPoints)} | ${formatTactics(
				tacticsByResource.get(resource) ?? []
			)} |`
		);
	}

	lines.push('');
	lines.push(
		`Total: ${totalPoints} discard bonus points across ${totalCards} tactic cards (${tactics.length} unique tactics).`
	);

	const noBonus = tactics.filter(({ bonus }) => !bonus.some(([, amount]) => amount !== 0));
	if (noBonus.length > 0) {
		lines.push(
			`No discard bonus: ${noBonus
				.map(({ id }) => id)
				.sort()
				.join(', ')}`
		);
	}

	console.log(lines.join('\n'));
}

await main();
