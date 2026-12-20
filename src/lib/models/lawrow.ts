/** Maximum number of laws kept in the row, to leave cards for the deck and laws in force. */
export const maxLawRowSize = 6;

/** A position in the law row. */
export interface LawSlot {
	index: number;
	/** Whether the law in this slot is discarded at the end of the turn. */
	expiration: boolean;
	/** Additional power cost to propose the law in this slot. */
	powerCost: number;
}

/** Number of laws in the row for a given player count. */
export function lawRowSize(playerCount: number): number {
	const players = Math.max(0, Math.floor(playerCount));
	return Math.max(3, Math.min(maxLawRowSize, 2 + Math.floor(players / 3)));
}

/**
 * Slots of a law row: the leftmost half expire at the end of the turn, the rightmost half
 * carry a surcharge increasing towards the right, and an odd-sized row has one neutral
 * central slot.
 */
export function lawSlotLayout(size: number): Array<LawSlot> {
	const slotCount = Math.max(0, Math.floor(size));
	const half = Math.floor(slotCount / 2);

	return Array.from({ length: slotCount }, (_, index) => {
		const fromRight = slotCount - 1 - index;
		return {
			index,
			expiration: index < half,
			powerCost: fromRight < half ? half - fromRight : 0
		};
	});
}

/** Number of leftmost slots that expire at the end of the turn. */
export function lawExpirationSlotCount(size: number): number {
	return Math.floor(Math.max(0, size) / 2);
}
