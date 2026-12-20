import { describe, expect, it } from 'vitest';
import { lawExpirationSlotCount, lawRowSize, lawSlotLayout } from '#lib/models/lawrow';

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
