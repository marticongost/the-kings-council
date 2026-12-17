import { describe, expect, it } from 'vitest';
import { crisisBagForCrisis, crisisBagSize, type CrisisBag } from '#lib/models/crisis-tokens';
import { SimulatorState } from '../src/routes/[locale=locale]/simulator/simulatorstate.svelte';

/** The danger of the danger tokens a bag holds. */
function dangerTokens(bag: CrisisBag): number {
	return (bag.danger1 ?? 0) + 2 * (bag.danger2 ?? 0) + 3 * (bag.danger3 ?? 0);
}

describe('crisis bag composition', () => {
	it('raises the danger of the bag crisis by crisis', () => {
		const bags = [1, 2, 3, 4].map(crisisBagForCrisis);

		for (const bag of bags) expect(crisisBagSize(bag)).toBe(12);
		expect(bags.map(dangerTokens)).toEqual([7, 10, 13, 16]);
		// A kingdom cannot face more crises than its fate deck holds.
		expect(crisisBagForCrisis(5)).toEqual(crisisBagForCrisis(4));
	});
});

describe('kingdom crisis progression', () => {
	it('changes its bag after each resolved crisis', () => {
		const simulator = new SimulatorState();
		simulator.newGame(4);
		const kingdom = simulator.kingdoms[0];
		const members = simulator.membersOf(kingdom.id).length;

		for (let crisis = 1; crisis <= 4; crisis += 1) {
			if (!kingdom.cards.some((ref) => simulator.cardOf(ref)?.type === 'crisis')) {
				const ref = kingdom.fateDeck.find(
					(candidate) => simulator.cardOf(candidate)?.type === 'crisis'
				);
				if (!ref) throw new Error('The fate deck holds no crisis to reveal');
				simulator.transaction('Revela la crisi', () => {
					kingdom.fateDeck = kingdom.fateDeck.filter((candidate) => candidate !== ref);
					kingdom.cards = [...kingdom.cards, ref];
				});
			}

			expect(kingdom.crisisDifficulty).not.toBeNull();
			expect(crisisBagSize(kingdom.crisisBag)).toBe(
				crisisBagSize(crisisBagForCrisis(crisis)) - members
			);

			const resolved = kingdom.cards.filter(
				(candidate) => simulator.cardOf(candidate)?.type === 'crisis'
			);
			simulator.transaction('Resol la crisi', () => {
				kingdom.cards = kingdom.cards.filter((candidate) => !resolved.includes(candidate));
			});

			expect(kingdom.crisesResolved).toBe(crisis);
			expect(kingdom.crisisBag).toEqual(crisisBagForCrisis(crisis + 1));
		}

		const beforeTurn = { ...kingdom.crisisBag };
		simulator.setTurn(5);
		expect(kingdom.crisisBag).toEqual(beforeTurn);
	});
});
