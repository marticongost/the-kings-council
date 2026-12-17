import { describe, expect, it } from 'vitest';
import { locales } from '#lib/i18n/locales';
import type { CardType } from '#lib/models/cards';
import type { CapabilityType } from '#lib/models/capabilities';
import { parse } from '#lib/models/effects';
import { getCardIcon } from '#lib/cardattributes';
import { svgs } from '#lib/assets/svg';
import { cardsCatalog } from '#lib/data/catalog';

/**
 * Card types whose actions are announced as they are used: either the card is public, or it
 * is revealed at the moment it is played. Actions are declared live, so a card that stays
 * secret while it is played cannot carry one.
 */
const announcedWhenPlayed: ReadonlySet<CardType> = new Set(['common', 'tactic', 'law', 'event']);

function declaresActionsInPrivate(type: CardType, hidden: boolean): boolean {
	return hidden && !announcedWhenPlayed.has(type);
}

/** Capability types a hidden asset may hold: those the game director resolves, or passive ones. */
const hiddenAssetCapabilityTypes: ReadonlySet<CapabilityType> = new Set([
	'secret',
	'reaction',
	'constant'
]);

const cards = cardsCatalog.all('ca');

/** Card data files, whose names become the ids of the cards they define. */
const cardDataFiles = Object.keys(import.meta.glob('/src/lib/data/**/*.ts')).filter(
	(path) => !path.endsWith('/catalog.ts') && !path.endsWith('/reusable-definitions.ts')
);

function cardIdOf(path: string): string {
	return path.slice(path.lastIndexOf('/') + 1, -'.ts'.length);
}

function describeCapability(cardId: string, index: number, type: CapabilityType): string {
	return `${cardId} (capability #${index + 1}, ${type})`;
}

/** Whether the capability text contains an ephemeral `{input …}` mark. */
function usesEphemeralInputMark(text: string): boolean {
	return /\{\s*input(?:\s|\})/.test(text);
}

describe('cards catalogue', () => {
	it('has localized, parseable text in every locale', () => {
		const problems: Array<string> = [];
		for (const locale of locales) {
			for (const card of cardsCatalog.all(locale)) {
				if (!card.title.trim()) problems.push(`${locale}:${card.id}: empty title`);
				if (card.notice && !card.notice.trim()) problems.push(`${locale}:${card.id}: empty notice`);
				for (const [index, capability] of card.capabilities.entries()) {
					if (!capability.effects.trim()) {
						problems.push(`${locale}:${card.id}: capability ${index + 1} empty effects`);
					}
					for (const chunk of parse(capability.effects)) {
						if (chunk.type === 'invalid') {
							problems.push(`${locale}:${card.id}: capability ${index + 1}: ${chunk.message}`);
						}
					}
					if (
						'restrictions' in capability &&
						capability.restrictions &&
						parse(capability.restrictions).some((chunk) => chunk.type === 'invalid')
					) {
						problems.push(`${locale}:${card.id}: capability ${index + 1} invalid restrictions`);
					}
				}
				if (card.type === 'crisis') {
					for (const [field, text] of [
						['test', card.test],
						['challenge', card.challenge.text],
						['penalty', card.penalty],
						['reward', card.highestContributionReward]
					] as const) {
						if (!text.trim()) problems.push(`${locale}:${card.id}: empty ${field}`);
						if (parse(text).some((chunk) => chunk.type === 'invalid')) {
							problems.push(`${locale}:${card.id}: invalid markup in ${field}`);
						}
					}
				}
			}
		}
		expect(problems).toEqual([]);
	});

	it('has an icon for every card', () => {
		const missing = cards.flatMap((card) => (svgs.has(getCardIcon(card)) ? [] : [card.id]));
		expect(
			missing,
			'The icon of a card is named after it, so renaming a card requires renaming its icon'
		).toEqual([]);
	});

	it('has no duplicate ids', () => {
		const counts = new Map<string, number>();
		for (const path of cardDataFiles) {
			const id = cardIdOf(path);
			counts.set(id, (counts.get(id) ?? 0) + 1);
		}

		const duplicates = [...counts].filter(([, count]) => count > 1).map(([id]) => id);
		expect(
			duplicates,
			'The id of a card is its file name, so two cards named alike silently overwrite each other'
		).toEqual([]);
	});
});

describe('hidden assets', () => {
	const hiddenAssets = cards.filter((card) => card.type === 'asset' && card.hidden);

	it('do not declare actions', () => {
		const offenders = hiddenAssets.flatMap((card) =>
			card.capabilities.flatMap((capability, index) =>
				capability.type === 'action' ? [describeCapability(card.id, index, capability.type)] : []
			)
		);

		expect(
			offenders,
			'Actions are announced by their player, so a hidden asset cannot hold one. Use a secret instead.'
		).toEqual([]);
	});

	it('only hold secrets, reactions and constants', () => {
		const offenders = hiddenAssets.flatMap((card) =>
			card.capabilities.flatMap((capability, index) =>
				hiddenAssetCapabilityTypes.has(capability.type)
					? []
					: [describeCapability(card.id, index, capability.type)]
			)
		);

		expect(
			offenders,
			'Hidden assets stay secret while they are used, so they only carry capabilities that the game director resolves.'
		).toEqual([]);
	});
});

describe('actions', () => {
	it('are only declared from cards the table can see', () => {
		const offenders = cards.flatMap((card) =>
			declaresActionsInPrivate(card.type, card.hidden)
				? card.capabilities.flatMap((capability, index) =>
						capability.type === 'action'
							? [describeCapability(card.id, index, capability.type)]
							: []
					)
				: []
		);

		expect(
			offenders,
			'An action on a card that stays secret cannot be announced to the table. Move it to a secret.'
		).toEqual([]);
	});

	it('never resolve a plot, which is always declared as a secret', () => {
		const offenders = cards.flatMap((card) =>
			card.capabilities.flatMap((capability, index) =>
				capability.type === 'action' && capability.effects.includes('{plot}')
					? [describeCapability(card.id, index, capability.type)]
					: []
			)
		);

		expect(
			offenders,
			'Plots are resolved in secret, so the capability that resolves one must be a secret.'
		).toEqual([]);
	});

	it('are never mixed with secrets or indications on the same card', () => {
		const concealed: ReadonlySet<CapabilityType> = new Set(['secret', 'indication']);
		const offenders = cards.flatMap((card) => {
			const types = new Set(card.capabilities.map((capability) => capability.type));
			const mixed = types.has('action') && [...types].some((type) => concealed.has(type));
			return mixed
				? card.capabilities.flatMap((capability, index) =>
						capability.type === 'action' || concealed.has(capability.type)
							? [describeCapability(card.id, index, capability.type)]
							: []
					)
				: [];
		});

		expect(
			offenders,
			'A card announces its actions, so it cannot also carry capabilities resolved in secret or shown as indications.'
		).toEqual([]);
	});

	it('do not use ephemeral input marks', () => {
		const offenders = cards.flatMap((card) =>
			card.capabilities.flatMap((capability, index) =>
				capability.type === 'action' &&
				(usesEphemeralInputMark(capability.effects) ||
					usesEphemeralInputMark(capability.restrictions ?? ''))
					? [describeCapability(card.id, index, capability.type)]
					: []
			)
		);

		expect(
			offenders,
			'Only secrets, reactions and indications hold blanks, so an action cannot use ephemeral input marks.'
		).toEqual([]);
	});
});
