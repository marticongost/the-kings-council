import { describe, expect, it } from 'vitest';
import {
	lawExpirationSlotCount,
	lawRowBrackets,
	lawRowSize,
	lawSlotLayout,
	lawSlotsPerBoard,
	splitLawSlots
} from '#lib/models/lawrow';

describe('law row size', () => {
	it('scales with the number of players', () => {
		expect([4, 5].map(lawRowSize)).toEqual([3, 3]);
		expect([6, 7, 8].map(lawRowSize)).toEqual([4, 4, 4]);
		expect([9, 10, 11].map(lawRowSize)).toEqual([5, 5, 5]);
		expect([12, 16].map(lawRowSize)).toEqual([6, 6]);
	});
});

describe('law row slots', () => {
	it('has half expire on the left and half with increasing costs on the right', () => {
		expect(lawSlotLayout(3)).toEqual([
			{ index: 0, expiration: true, powerCost: 0 },
			{ index: 1, expiration: false, powerCost: 0 },
			{ index: 2, expiration: false, powerCost: 1 }
		]);
		expect(lawSlotLayout(4)).toEqual([
			{ index: 0, expiration: true, powerCost: 0 },
			{ index: 1, expiration: true, powerCost: 0 },
			{ index: 2, expiration: false, powerCost: 1 },
			{ index: 3, expiration: false, powerCost: 2 }
		]);
		expect(lawSlotLayout(6).map((slot) => slot.powerCost)).toEqual([0, 0, 0, 1, 2, 3]);
	});

	it('counts expiration slots', () => {
		expect([3, 4, 5, 6].map(lawExpirationSlotCount)).toEqual([1, 2, 2, 3]);
	});
});

describe('law row player brackets', () => {
	it('lists the player brackets from the manual in order', () => {
		expect(
			lawRowBrackets.map(({ minPlayers, maxPlayers, size }) => [minPlayers, maxPlayers, size])
		).toEqual([
			[4, 5, 3],
			[6, 8, 4],
			[9, 11, 5],
			[12, undefined, 6]
		]);
	});

	it('assigns every player count to a bracket with its row size', () => {
		for (let players = 4; players <= 20; players++) {
			const bracket = lawRowBrackets.find(
				({ minPlayers, maxPlayers }) =>
					players >= minPlayers && (maxPlayers === undefined || players <= maxPlayers)
			);

			expect(bracket, `player count ${players}`).toBeDefined();
			expect(lawRowSize(players), `player count ${players}`).toBe(bracket?.size);
		}
	});
});

describe('law row board pages', () => {
	it('keeps rows up to four slots on one page and balances larger rows', () => {
		expect(
			[3, 4, 5, 6].map((size) => splitLawSlots(lawSlotLayout(size)).map((page) => page.length))
		).toEqual([[3], [4], [3, 2], [3, 3]]);
	});

	it('preserves the original slot layout across pages', () => {
		for (const size of [3, 4, 5, 6]) {
			const slots = lawSlotLayout(size);
			const pages = splitLawSlots(slots);

			expect(pages.flat()).toEqual(slots);
			expect(pages.every((page) => page.length <= lawSlotsPerBoard)).toBe(true);
		}
	});
});
