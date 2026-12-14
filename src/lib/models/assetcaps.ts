import type { Card } from './cards';

/** Assets a player may hold of each visibility, counted in two independent pools. */
export const visibleAssetLimit = 4;
export const hiddenAssetLimit = 4;

/** Assets a player holds, split by whether other players can see them. */
export interface AssetSlots {
	visible: number;
	hidden: number;
}

/** Counts the assets among a player's cards, by visibility. */
export function assetSlots(cards: ReadonlyArray<Card>): AssetSlots {
	const slots: AssetSlots = { visible: 0, hidden: 0 };
	for (const card of cards) {
		if (card.type !== 'asset') continue;
		if (card.hidden) slots.hidden += 1;
		else slots.visible += 1;
	}
	return slots;
}

/** The assets a player holds beyond the limit, by visibility; zero when they fit. */
export function assetsOverLimit(cards: ReadonlyArray<Card>): AssetSlots {
	const slots = assetSlots(cards);
	return {
		visible: Math.max(0, slots.visible - visibleAssetLimit),
		hidden: Math.max(0, slots.hidden - hiddenAssetLimit)
	};
}

/** Whether the player can take an asset of the given visibility without discarding one. */
export function canAcquireAsset(cards: ReadonlyArray<Card>, hidden: boolean): boolean {
	const slots = assetSlots(cards);
	return (hidden ? slots.hidden : slots.visible) < (hidden ? hiddenAssetLimit : visibleAssetLimit);
}

/**
 * The effectiveness of an asset bid: the gold bid minus the assets the bidder holds.
 * Bids with an effectiveness of zero or less are not made.
 */
export function bidEffectiveness(goldBid: number, assetsHeld: number): number {
	return goldBid - assetsHeld;
}

/** The largest effective bid a player can make with this much gold, favour and assets. */
export function bidCapacity(gold: number, favour: number, assetsHeld: number): number {
	return Math.max(0, gold + favour - assetsHeld);
}
