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

/** A player count bracket that shares the same law row layout. */
export interface LawRowBracket {
	/** Lowest player count in the bracket, including the game director's exclusion. */
	readonly minPlayers: number;
	/** Highest player count in the bracket, or undefined when the bracket is open-ended. */
	readonly maxPlayers?: number;
	readonly size: number;
}

/** Player count brackets from the manual, each with its law row size. */
export const lawRowBrackets: ReadonlyArray<LawRowBracket> = [
	{ minPlayers: 4, maxPlayers: 5, size: lawRowSize(4) },
	{ minPlayers: 6, maxPlayers: 8, size: lawRowSize(6) },
	{ minPlayers: 9, maxPlayers: 11, size: lawRowSize(9) },
	{ minPlayers: 12, size: lawRowSize(12) }
];

/** Maximum number of full-size law cards that fit in a row on one A4 board page. */
export const lawSlotsPerBoard = 4;

/**
 * Splits the slots of a law row into balanced pages of at most `lawSlotsPerBoard` slots,
 * preserving their order and original layout.
 */
export function splitLawSlots(slots: ReadonlyArray<LawSlot>): Array<Array<LawSlot>> {
	if (slots.length === 0) return [];

	const pageCount = Math.ceil(slots.length / lawSlotsPerBoard);
	const pageSize = Math.floor(slots.length / pageCount);
	const extra = slots.length % pageCount;
	let start = 0;

	return Array.from({ length: pageCount }, (_, page) => {
		const count = pageSize + (page < extra ? 1 : 0);
		const pageSlots = slots.slice(start, start + count);
		start += count;
		return pageSlots;
	});
}
