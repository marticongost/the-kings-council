import { describe, expect, it } from 'vitest';
import type { Card } from '#lib/models/cards';
import {
	assetsOverLimit,
	assetSlots,
	bidCapacity,
	bidEffectiveness,
	canAcquireAsset,
	hiddenAssetLimit,
	visibleAssetLimit
} from '#lib/models/assetcaps';

function asset(hidden: boolean): Card {
	return { type: 'asset', hidden } as Card;
}

describe('asset slots', () => {
	it('counts visible and hidden assets separately and ignores other cards', () => {
		const cards = [asset(false), asset(false), asset(true), { type: 'tactic' } as Card];

		expect(assetSlots(cards)).toEqual({ visible: 2, hidden: 1 });
	});

	it('fits a player below both limits', () => {
		const cards = Array.from({ length: visibleAssetLimit - 1 }, () => asset(false));

		expect(assetsOverLimit(cards)).toEqual({ visible: 0, hidden: 0 });
		expect(canAcquireAsset(cards, false)).toBe(true);
	});

	it('refuses a pool that is already full', () => {
		const cards = Array.from({ length: visibleAssetLimit }, () => asset(false));

		expect(canAcquireAsset(cards, false)).toBe(false);
		expect(canAcquireAsset(cards, true)).toBe(true);
	});

	it('reports how many assets of each pool overflow', () => {
		const cards = [
			...Array.from({ length: visibleAssetLimit + 2 }, () => asset(false)),
			...Array.from({ length: hiddenAssetLimit + 1 }, () => asset(true))
		];

		expect(assetsOverLimit(cards)).toEqual({ visible: 2, hidden: 1 });
	});
});

describe('bid effectiveness', () => {
	it('subtracts the assets held from the gold bid', () => {
		expect(bidEffectiveness(5, 3)).toBe(2);
		expect(bidEffectiveness(3, 0)).toBe(3);
	});

	it('marks bids covered by the bidder assets as invalid', () => {
		expect(bidEffectiveness(2, 2)).toBe(0);
		expect(bidEffectiveness(2, 5)).toBeLessThan(0);
	});

	it('caps the highest effective bid at the available gold plus favour minus assets', () => {
		expect(bidCapacity(6, 0, 3)).toBe(3);
		expect(bidCapacity(2, 1, 5)).toBe(0);
	});
});
