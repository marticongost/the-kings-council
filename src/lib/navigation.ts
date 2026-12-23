import type { ResolvedPathname } from '$app/types';
import { resolve } from '$app/paths';
import { cardBackTypes, getCardBackTitle, type CardBackType } from './cardbacks';
import type { Locale } from './i18n/locales';
import { translate, type LocalizedText } from './i18n/localized';

/** A static route that can be linked from the navigation, without locale or path parameters. */
export type NavigationRouteId =
	| '/cards'
	| '/fate-cards'
	| '/plot-cards'
	| '/rules'
	| '/simulator'
	| '/kingdom-sheets'
	| '/law-row-boards'
	| '/resources'
	| '/card-backs';

/**
 * `resolve` is typed per route id, with different arguments for each of them, so TypeScript
 * cannot resolve a union of ids. Every navigation page shares the same `locale` parameter.
 */
const resolveRoute = resolve as unknown as (
	route: string,
	params: { locale: Locale }
) => ResolvedPathname;

const resolveCardBack = (locale: Locale, type: CardBackType): ResolvedPathname =>
	resolve('/[locale=locale]/card-backs/[type]', { locale, type }) as ResolvedPathname;

export interface NavigationEntryProps {
	/** The page this entry links to. Group entries leave it out. */
	id?: NavigationRouteId;
	title: string;
	/** Icon file inside the `nav` asset folder, for entries shown in the menu bar. */
	icon?: string;
	/** Resolves the URL of pages that take parameters, instead of using `id`. */
	url?: () => string;
	children?: ReadonlyArray<NavigationEntry>;
	locale: Locale;
}

export class NavigationEntry {
	readonly id: NavigationRouteId | undefined;
	readonly title: string;
	readonly icon: string | undefined;
	readonly children: ReadonlyArray<NavigationEntry>;
	private readonly getUrl: (() => string) | undefined;

	constructor({ id, title, icon, url, children = [], locale }: NavigationEntryProps) {
		this.id = id;
		this.title = title;
		this.icon = icon;
		this.children = children;
		this.getUrl = url ?? (id ? () => resolveRoute(`/[locale=locale]${id}`, { locale }) : undefined);
	}

	/** The page URL, or undefined for group entries that only group their child pages. */
	get url(): string | undefined {
		return this.getUrl?.();
	}

	/** The page URL as a root-absolute path, independent of the page being rendered. */
	get path(): string | undefined {
		const url = this.url;
		if (!url) return undefined;

		// `resolve` produces URLs relative to the current page (e.g. `./rules` or
		// `../rules`) during SSR and prerendering, while `page.url.pathname` is
		// always root-absolute. Normalise so both render modes match.
		let path = url;
		while (path.startsWith('../')) {
			path = path.slice(3);
		}
		if (path.startsWith('./')) {
			path = path.slice(1);
		} else if (!path.startsWith('/')) {
			path = `/${path}`;
		}
		return path;
	}

	matches(pathname: string): boolean {
		const path = this.path;
		if (!path) return false;
		if (pathname === path) return true;

		const prefix = path.endsWith('/') ? path : `${path}/`;
		return pathname.startsWith(prefix);
	}

	/** Whether this entry or any of its descendants matches the given pathname. */
	contains(pathname: string): boolean {
		return this.matches(pathname) || this.children.some((child) => child.contains(pathname));
	}
}

const navTitles: Record<string, LocalizedText> = {
	rules: { ca: 'Regles', en: 'Rules' },
	cards: { ca: 'Cartes', en: 'Cards' },
	'fate-cards': { ca: 'Cartes de destí', en: 'Fate cards' },
	'plot-cards': { ca: 'Cartes de complot', en: 'Plot cards' },
	simulator: { ca: 'Simulador', en: 'Simulator' },
	resources: { ca: 'Recursos', en: 'Resources' },
	'kingdom-sheets': { ca: 'Fitxes de regne', en: 'Kingdom sheets' },
	'law-row-boards': { ca: 'Taulers de la fila de lleis', en: 'Law row boards' },
	'card-backs': { ca: 'Revers cartes', en: 'Card backs' }
};

export function navigationEntries(locale: Locale): ReadonlyArray<NavigationEntry> {
	const title = (key: keyof typeof navTitles) => translate(navTitles[key], locale);
	const cardBackEntries = cardBackTypes.map(
		(type) =>
			new NavigationEntry({
				title: getCardBackTitle(type, locale),
				url: () => resolveCardBack(locale, type),
				locale
			})
	);

	return [
		new NavigationEntry({
			id: '/rules',
			title: title('rules'),
			icon: 'nav/rules.svg',
			locale
		}),
		new NavigationEntry({
			id: '/cards',
			title: title('cards'),
			icon: 'nav/cards.svg',
			locale,
			children: [
				new NavigationEntry({
					id: '/cards',
					title: title('cards'),
					icon: 'nav/cards.svg',
					locale
				}),
				new NavigationEntry({
					id: '/fate-cards',
					title: title('fate-cards'),
					icon: 'nav/fate-cards.svg',
					locale
				}),
				new NavigationEntry({
					id: '/plot-cards',
					title: title('plot-cards'),
					icon: 'nav/cards.svg',
					locale
				})
			]
		}),
		new NavigationEntry({
			id: '/simulator',
			title: title('simulator'),
			icon: 'nav/simulator.svg',
			locale
		}),
		new NavigationEntry({
			id: '/resources',
			title: title('resources'),
			icon: 'nav/materials.svg',
			locale,
			children: [
				new NavigationEntry({
					id: '/kingdom-sheets',
					title: title('kingdom-sheets'),
					icon: 'nav/kingdom-sheets.svg',
					locale
				}),
				new NavigationEntry({
					id: '/law-row-boards',
					title: title('law-row-boards'),
					icon: 'nav/rules.svg',
					locale
				}),
				new NavigationEntry({
					id: '/card-backs',
					title: title('card-backs'),
					icon: 'nav/cards.svg',
					locale,
					children: cardBackEntries
				})
			]
		})
	];
}

function findTrail(entry: NavigationEntry, pathname: string): Array<NavigationEntry> | undefined {
	// Deeper entries win, so a parent whose path prefixes a child still resolves to the child.
	for (const child of entry.children) {
		const trail = findTrail(child, pathname);
		if (trail) return [entry, ...trail];
	}
	return entry.matches(pathname) ? [entry] : undefined;
}

/** Returns the entries of the given tree from its top level down to the page matching the pathname. */
export function getTrail(
	tree: ReadonlyArray<NavigationEntry>,
	pathname: string
): ReadonlyArray<NavigationEntry> {
	for (const entry of tree) {
		const trail = findTrail(entry, pathname);
		if (trail) return trail;
	}
	return [];
}

/** Returns the entries from the top-level one down to the page matching the pathname. */
export function getCurrentTrail(pathname: string, locale: Locale): ReadonlyArray<NavigationEntry> {
	return getTrail(navigationEntries(locale), pathname);
}

/** Returns the navigation entry matching the given pathname, if any. */
export function getCurrentEntry(pathname: string, locale: Locale): NavigationEntry | undefined {
	return getCurrentTrail(pathname, locale).at(-1);
}
