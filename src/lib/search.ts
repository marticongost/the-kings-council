import { locales, type Locale } from './i18n/locales';
import { translate, type LocalizedText } from './i18n/localized';
import { cardTypes, type Card } from './models/cards';
import { getProperties, getProperty, type Property, type PropertyId } from './models/properties';

export type FilterOption = {
	kind: 'option';
	id: string;
	title: string;
	matches: (card: Card) => boolean;
};

export type FilterGroup = {
	kind: 'group';
	id: string;
	title: string;
	options: ReadonlyArray<FilterOption>;
};

export type FilterEntry = FilterOption | FilterGroup;

const filterGroupTitles: Record<string, LocalizedText> = {
	all: { ca: 'Qualsevol', en: 'Any' },
	goals: { ca: 'Objectius', en: 'Goals' },
	goal: { ca: 'Objectiu', en: 'Goal' },
	'goal-collective': { ca: 'Objectiu (col·lectiu)', en: 'Goal (collective)' },
	'goal-personal': { ca: 'Objectiu (personal)', en: 'Goal (personal)' },
	assets: { ca: 'Actiu', en: 'Asset' },
	asset: { ca: 'Actiu', en: 'Asset' },
	'asset-visible': { ca: 'Actiu (visible)', en: 'Asset (visible)' },
	'asset-hidden': { ca: 'Actiu (ocult)', en: 'Asset (hidden)' }
};

function localizedTitle(key: string, locale: Locale): string {
	const text = filterGroupTitles[key];
	return text ? translate(text, locale) : key;
}

function buildFilterEntries(locale: Locale): ReadonlyArray<FilterEntry> {
	const entries: Array<FilterEntry> = [
		{
			kind: 'option',
			id: 'all',
			title: localizedTitle('all', locale),
			matches: () => true
		},
		{
			kind: 'option',
			id: 'common',
			title: getProperty('common', locale).title,
			matches: (card) => card.type === 'common'
		},
		{
			kind: 'option',
			id: 'office',
			title: getProperty('office', locale).title,
			matches: (card) => card.type === 'office'
		},
		{
			kind: 'group',
			id: 'goals',
			title: localizedTitle('goals', locale),
			options: [
				{
					kind: 'option',
					id: 'goal',
					title: localizedTitle('goal', locale),
					matches: (card) => card.type === 'goal'
				},
				{
					kind: 'option',
					id: 'goal-collective',
					title: localizedTitle('goal-collective', locale),
					matches: (card) => card.type === 'goal' && card.goalType === 'collective'
				},
				{
					kind: 'option',
					id: 'goal-personal',
					title: localizedTitle('goal-personal', locale),
					matches: (card) => card.type === 'goal' && card.goalType === 'personal'
				}
			]
		},
		{
			kind: 'option',
			id: 'event',
			title: getProperty('event', locale).title,
			matches: (card) => card.type === 'event'
		},
		{
			kind: 'option',
			id: 'crisis',
			title: getProperty('crisis', locale).title,
			matches: (card) => card.type === 'crisis'
		},
		{
			kind: 'option',
			id: 'law',
			title: getProperty('law', locale).title,
			matches: (card) => card.type === 'law'
		},
		{
			kind: 'option',
			id: 'tactic',
			title: getProperty('tactic', locale).title,
			matches: (card) => card.type === 'tactic'
		},
		{
			kind: 'group',
			id: 'assets',
			title: localizedTitle('assets', locale),
			options: [
				{
					kind: 'option',
					id: 'asset',
					title: localizedTitle('asset', locale),
					matches: (card) => card.type === 'asset'
				},
				{
					kind: 'option',
					id: 'asset-visible',
					title: localizedTitle('asset-visible', locale),
					matches: (card) => card.type === 'asset' && !card.hidden
				},
				{
					kind: 'option',
					id: 'asset-hidden',
					title: localizedTitle('asset-hidden', locale),
					matches: (card) => card.type === 'asset' && card.hidden
				}
			]
		},
		{
			kind: 'option',
			id: 'house',
			title: getProperty('house', locale).title,
			matches: (card) => card.type === 'house'
		}
	];

	return entries.sort((a, b) => {
		// Keep "Any" first, then sort the rest alphabetically.
		if (a.id === 'all') return -1;
		if (b.id === 'all') return 1;
		return a.title.localeCompare(b.title, locale, { sensitivity: 'base' });
	});
}

const filterEntriesByLocale = Object.fromEntries(
	locales.map((locale) => [locale, buildFilterEntries(locale)])
) as unknown as Record<Locale, ReadonlyArray<FilterEntry>>;

export function getFilterEntries(locale: Locale): ReadonlyArray<FilterEntry> {
	return filterEntriesByLocale[locale];
}

const typePropertyIds = new Set<string>(cardTypes);

const filterablePropertiesByLocale = Object.fromEntries(
	locales.map((locale) => [
		locale,
		getProperties(locale)
			.filter((property) => !typePropertyIds.has(property.id))
			.sort((a, b) => a.title.localeCompare(b.title, locale, { sensitivity: 'base' }))
	])
) as unknown as Record<Locale, ReadonlyArray<Property>>;

export function getFilterableProperties(locale: Locale): ReadonlyArray<Property> {
	return filterablePropertiesByLocale[locale];
}

export function searchTerms(query: string, locale: Locale): Array<string> {
	return query.trim().toLocaleLowerCase(locale).split(/\s+/).filter(Boolean);
}

export function matchesSearch(card: Card, terms: Array<string>, locale: Locale): boolean {
	if (terms.length === 0) return true;
	const haystack = [card.title, ...[...card.properties].map((property) => property.title)]
		.join(' ')
		.toLocaleLowerCase(locale);
	return terms.every((term) => haystack.includes(term));
}

export function matchingCards(cards: Array<Card>, query: string, locale: Locale): Array<Card> {
	const terms = searchTerms(query, locale);
	return cards
		.filter((card) => matchesSearch(card, terms, locale))
		.sort((a, b) => a.title.localeCompare(b.title, locale, { sensitivity: 'base' }));
}

function allOptions(entries: ReadonlyArray<FilterEntry>): Array<FilterOption> {
	const options: Array<FilterOption> = [];
	for (const entry of entries) {
		if (entry.kind === 'group') options.push(...entry.options);
		else options.push(entry);
	}
	return options;
}

export function findFilterOption(id: string, locale: Locale): FilterOption | undefined {
	return allOptions(getFilterEntries(locale)).find((option) => option.id === id);
}

export function cardsWithProperties(
	cards: Array<Card>,
	selectedProperties: ReadonlyArray<PropertyId>,
	locale: Locale
): Array<Card> {
	if (selectedProperties.length === 0) return cards;
	const required = new Set(selectedProperties);
	return cards.filter((card) => {
		const properties = card.properties;
		for (const id of required) {
			if (!properties.has(getProperty(id, locale))) return false;
		}
		return true;
	});
}

export function filterCards(
	cards: Array<Card>,
	query: string,
	selectedFilter: string,
	selectedProperties: ReadonlyArray<PropertyId>,
	locale: Locale
): Array<Card> {
	const option = findFilterOption(selectedFilter, locale);
	const matches = matchingCards(cards, query, locale);
	const typed = option ? matches.filter(option.matches) : matches;
	return cardsWithProperties(typed, selectedProperties, locale);
}

export function countByOption(
	cards: Array<Card>,
	query: string,
	selectedProperties: ReadonlyArray<PropertyId>,
	locale: Locale
): Map<string, number> {
	const options = allOptions(getFilterEntries(locale));
	const counts = new Map<string, number>();
	for (const option of options) counts.set(option.id, 0);
	for (const card of cardsWithProperties(
		matchingCards(cards, query, locale),
		selectedProperties,
		locale
	)) {
		for (const option of options) {
			if (option.matches(card)) {
				counts.set(option.id, (counts.get(option.id) ?? 0) + 1);
			}
		}
	}
	return counts;
}

export function countByProperty(
	cards: Array<Card>,
	query: string,
	selectedFilter: string,
	selectedProperties: ReadonlyArray<PropertyId>,
	locale: Locale
): Map<PropertyId, number> {
	const option = findFilterOption(selectedFilter, locale);
	const matches = matchingCards(cards, query, locale);
	const typed = option ? matches.filter(option.matches) : matches;
	const scoped = cardsWithProperties(typed, selectedProperties, locale);
	const counts = new Map<PropertyId, number>();
	const filterableProperties = getFilterableProperties(locale);
	for (const property of filterableProperties) counts.set(property.id, 0);
	for (const card of scoped) {
		const properties = card.properties;
		for (const property of filterableProperties) {
			if (properties.has(property)) {
				counts.set(property.id, (counts.get(property.id) ?? 0) + 1);
			}
		}
	}
	return counts;
}

export function getVisibleOptionIds(cards: Array<Card>, locale: Locale): ReadonlySet<string> {
	const ids = new Set<string>(['all']);
	const options = allOptions(getFilterEntries(locale));
	for (const card of cards) {
		for (const option of options) {
			if (option.matches(card)) {
				ids.add(option.id);
			}
		}
	}
	return ids;
}

export function getVisiblePropertyIds(cards: Array<Card>, locale: Locale): ReadonlySet<PropertyId> {
	const ids = new Set<PropertyId>();
	for (const card of cards) {
		for (const property of getFilterableProperties(locale)) {
			if (card.properties.has(property)) {
				ids.add(property.id);
			}
		}
	}
	return ids;
}
