import { describe, expect, it } from 'vitest';
import { svgs } from '#lib/assets/svg';
import { plotDeckSize, plotDifferences, plotResolutionCards } from '#lib/plot-cards';

/** Probability of a favourable outcome at each difference level: the doubling curve. */
const favourableProbability = [1, 2, 4, 8, 12, 14, 15].map((value) => value / 16);

describe('plot resolution deck', () => {
	it('has one card per card in the deck, each with one outcome per difference level', () => {
		expect(plotResolutionCards).toHaveLength(plotDeckSize);
		for (const card of plotResolutionCards) {
			expect(card).toHaveLength(plotDifferences.length);
		}
	});

	it('matches the doubling curve for both success and evasion at every level', () => {
		plotDifferences.forEach((_, level) => {
			const successes = plotResolutionCards.filter((card) => card[level].success).length;
			const evasions = plotResolutionCards.filter((card) => !card[level].detected).length;
			const expected = favourableProbability[level] * plotDeckSize;

			expect(successes).toBe(expected);
			expect(evasions).toBe(expected);
		});
	});

	it('keeps success and evasion independent up to a single card', () => {
		plotDifferences.forEach((_, level) => {
			const both = plotResolutionCards.filter(
				(card) => card[level].success && !card[level].detected
			).length;
			const expected = favourableProbability[level] ** 2 * plotDeckSize;

			// Half a card of rounding, plus the one card that guarantees the extreme outcomes.
			expect(Math.abs(both - expected)).toBeLessThan(1);
		});
	});

	it('keeps all four combinations possible at every level', () => {
		const combinations = [
			{ success: true, detected: false },
			{ success: true, detected: true },
			{ success: false, detected: false },
			{ success: false, detected: true }
		];

		plotDifferences.forEach((_, level) => {
			for (const combination of combinations) {
				const matches = plotResolutionCards.filter(
					(card) =>
						card[level].success === combination.success &&
						card[level].detected === combination.detected
				).length;

				expect(matches).toBeGreaterThanOrEqual(1);
			}
		});
	});

	it('labels the outcomes with the plot icons', () => {
		for (const icon of ['plots/plot-blocked.svg', 'plots/plot-detected.svg']) {
			expect(svgs.has(icon)).toBe(true);
		}
	});
});
