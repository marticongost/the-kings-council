import { describe, expect, it } from 'vitest';
import { declare, traits } from '#lib/styles/processor';

const { is, either, all } = traits('regular', 'reaction', 'hidden');

const getStyles = declare({
	capability: {
		color: 'black',
		[is('regular')]: { color: 'red' },
		[is('reaction')]: { color: 'blue' },
		[is('hidden')]: { fontStyle: 'italic' },
		[either('regular', 'hidden')]: { fontWeight: 'bold' },
		[all('regular', 'hidden')]: { textDecoration: 'underline' },
		'&:hover': { opacity: 0.5 }
	},
	title: {
		[is('hidden')]: { textDecoration: 'underline' }
	}
});

describe('declare', () => {
	it('returns the base classes when no trait is enabled', () => {
		const styles = getStyles();

		expect(styles.capability).not.toContain(' ');
		expect(styles.title).toBeTypeOf('string');
	});

	it('combines the classes of every matching condition', () => {
		const none = getStyles().capability;
		const regular = getStyles({ regular: true }).capability;
		const hidden = getStyles({ hidden: true }).capability;
		const both = getStyles({ regular: true, hidden: true }).capability;

		expect(regular).not.toBe(none);
		expect(hidden).not.toBe(none);
		expect(both).not.toBe(regular);
		expect(both).not.toBe(hidden);
	});

	it('only conditions the parts that declare the trait', () => {
		expect(getStyles({ regular: true }).title).toBe(getStyles().title);
		expect(getStyles({ hidden: true }).title).not.toBe(getStyles().title);
	});

	it('ignores traits the declaration does not use', () => {
		expect(getStyles({ unused: true })).toBe(getStyles());
	});

	it('accepts a single trait name', () => {
		expect(getStyles('reaction')).toBe(getStyles({ reaction: true }));
	});

	it('returns the same class names for the same traits', () => {
		expect(getStyles({ regular: true })).toBe(getStyles({ regular: true }));
		expect(getStyles({ regular: true })).not.toBe(getStyles({ hidden: true }));
	});

	it('generates class names that are valid CSS identifiers', () => {
		for (const value of Object.values(getStyles({ regular: true, hidden: true }))) {
			expect(value).toMatch(/^[\w-]+$/);
		}
	});

	it('rejects trait conditions next to the parts', () => {
		expect(() => declare({ [is('regular')]: { color: 'red' } } as never)).toThrow(
			/Trait conditions belong inside a part/
		);
	});

	it('throws on a symbol that is not a declared trait', () => {
		expect(() => declare({ part: { [Symbol('stray')]: { color: 'red' } } as never })).toThrow(
			/Unknown trait on "part"/
		);
	});
});

describe('traits', () => {
	it('applies `either` conditions when any of their traits is enabled', () => {
		const styles = declare({ part: { [either('regular', 'hidden')]: { color: 'red' } } });

		expect(styles({ regular: true }).part).toBe(styles({ hidden: true }).part);
		expect(styles({ regular: true }).part).not.toBe(styles().part);
	});

	it('applies `all` conditions only when every trait is enabled', () => {
		const styles = declare({ part: { [all('regular', 'hidden')]: { color: 'red' } } });

		expect(styles({ regular: true }).part).toBe(styles().part);
		expect(styles({ regular: true, hidden: true }).part).not.toBe(styles().part);
	});
});
