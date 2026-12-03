import { css, cx } from '@emotion/css';
import type { CSSObject } from '@emotion/css/create-instance';

/** The traits that are switched on when styles are requested. */
export type TraitState = Readonly<Record<string, boolean>>;
export type EnabledTraits = TraitState | string;

interface TraitCondition {
	readonly names: ReadonlyArray<string>;
	readonly mode: 'any' | 'all';
}

/** Conditions are symbols because they are used as keys, next to the part's CSS properties. */
const traitConditions = new Map<symbol, TraitCondition>();

const condition = (
	mode: TraitCondition['mode'],
	kind: string,
	names: ReadonlyArray<string>
): symbol => {
	// The label ends up in the class name, so it must be a valid CSS identifier.
	const label = `${kind}-${names.join('-').replace(/[^\w-]+/g, '-')}`;
	const key = Symbol(label);
	traitConditions.set(key, { names, mode });
	return key;
};

export interface Traits<T extends string = string> {
	/** The styles apply when the trait is on. */
	is(name: T): symbol;
	/** The styles apply when at least one of the traits is on. */
	either(...names: T[]): symbol;
	/** The styles apply when all the traits are on. */
	all(...names: T[]): symbol;
}

/** Declares the traits a set of styles can be conditioned on, so that `is` and friends are typed. */
export const traits = <T extends string>(..._: ReadonlyArray<T>): Traits<T> => ({
	is: (name) => condition('any', 'is', [name]),
	either: (...either) => condition('any', 'either', either),
	all: (...every) => condition('all', 'all', every)
});

const applies = ({ names, mode }: TraitCondition, enabled: ReadonlySet<string>): boolean =>
	mode === 'all'
		? names.every((name) => enabled.has(name))
		: names.some((name) => enabled.has(name));

const enabledTraits = (enabled: EnabledTraits | undefined): ReadonlySet<string> => {
	if (enabled === undefined) {
		return new Set();
	}
	if (typeof enabled === 'string') {
		return new Set([enabled]);
	}
	return new Set(Object.keys(enabled).filter((name) => enabled[name]));
};

// The mapped type must stay inline (rather than `Record<keyof R & string, string>`)
// so that "Go to Definition" on `getStyles().somePart` jumps to the key in the rules literal.
export const declare = <R extends Record<string, CSSObject>>(
	rules: R
): ((enabled?: EnabledTraits) => { [K in keyof R]: string }) => {
	const baseClasses: Record<string, string> = {};
	const conditionedClasses: Record<
		string,
		Array<{ condition: TraitCondition; className: string }>
	> = {};
	const declaredTraits = new Set<string>();

	if (Object.getOwnPropertySymbols(rules).length > 0) {
		throw new Error('Trait conditions belong inside a part, not next to the parts.');
	}

	for (const partName of Object.keys(rules)) {
		const part = rules[partName as keyof R] as unknown as CSSObject & Record<symbol, CSSObject>;
		const base: CSSObject = {};
		for (const [key, value] of Object.entries(part)) {
			(base as Record<string, unknown>)[key] = value;
		}
		baseClasses[partName] = css({ label: partName, ...base });

		conditionedClasses[partName] = Object.getOwnPropertySymbols(part).map((trait) => {
			const traitCondition = traitConditions.get(trait);
			if (!traitCondition) {
				throw new Error(`Unknown trait on "${partName}": ${String(trait)}`);
			}
			for (const name of traitCondition.names) {
				declaredTraits.add(name);
			}
			return {
				condition: traitCondition,
				className: css({ label: `${partName}--${String(trait.description)}`, ...part[trait] })
			};
		});
	}

	const cache = new Map<string, { [K in keyof R]: string }>();

	return (enabled) => {
		const on = new Set([...enabledTraits(enabled)].filter((name) => declaredTraits.has(name)));
		const cacheKey = [...on].sort().join('\u0000');
		const cached = cache.get(cacheKey);
		if (cached) {
			return cached;
		}

		const styles = {} as { [K in keyof R]: string };
		for (const partName of Object.keys(baseClasses)) {
			const matched = conditionedClasses[partName]
				.filter(({ condition }) => applies(condition, on))
				.map(({ className }) => className);
			styles[partName as keyof R] = matched.length
				? cx(baseClasses[partName], ...matched)
				: baseClasses[partName];
		}
		cache.set(cacheKey, styles);
		return styles;
	};
};

export const mergeRules = (...rules: Array<CSSObject>): CSSObject => {
	const result: CSSObject = {};
	for (const rule of rules) {
		for (const [key, value] of Object.entries(rule)) {
			const existing = result[key as keyof CSSObject];
			if (
				typeof value === 'object' &&
				value !== null &&
				!Array.isArray(value) &&
				typeof existing === 'object' &&
				existing !== null &&
				!Array.isArray(existing)
			) {
				result[key as keyof CSSObject] = { ...existing, ...value } as never;
			} else {
				result[key as keyof CSSObject] = value as never;
			}
		}
	}
	return result;
};
