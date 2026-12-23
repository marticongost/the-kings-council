import type { Locale } from '#lib/i18n/locales';
import { translate, type LocalizedText } from '#lib/i18n/localized';
import { officeTitleData, officeTypes } from './offices';
import { propertyData } from './properties';

export const keywords = {
	resource: { ca: 'recurs', en: 'resource' },
	offices: { ca: 'càrrecs', en: 'offices' },
	card: { ca: 'carta', en: 'card' },
	subject: { ca: 'súbdit', en: 'subject' },
	subjects: { ca: 'súbdits', en: 'subjects' },
	vote: { ca: 'votació', en: 'vote' },
	votes: { ca: 'votacions', en: 'votes' },
	aggression: { ca: 'agressió', en: 'aggression' },
	duel: { ca: 'Duel', en: 'Duel' },
	exile: { ca: 'Expulsar', en: 'Exile' },
	exiled: { ca: 'expulsat', en: 'exiled' },
	plot: { ca: 'complot', en: 'plot' },
	plots: { ca: 'complots', en: 'plots' },
	execute: { ca: 'Executar', en: 'Execute' },
	executed: { ca: 'executat', en: 'executed' },
	discard: { ca: 'Descartar', en: 'Discard' },
	reveal: { ca: 'Revelar', en: 'Reveal' },
	disable: { ca: 'Inhabilitar', en: 'Disable' },
	assets: { ca: 'actius', en: 'assets' },
	actions: { ca: 'accions', en: 'actions' },
	secrets: { ca: 'secrets', en: 'secrets' },
	objectives: { ca: 'objectius', en: 'objectives' },
	tactics: { ca: 'tàctiques', en: 'tactics' },
	'kingdom-stat': { ca: 'indicador del regne', en: 'kingdom stat' },
	'kingdom-stats': { ca: 'indicadors del regne', en: 'kingdom stats' },
	'assets-bid': { ca: "subhasta d'actius", en: 'assets bid' },
	'assets-market': { ca: "mercat d'actius", en: 'assets market' },
	'laws-row': { ca: 'fila de lleis', en: 'law row' },
	exhausted: { ca: 'exhaurida', en: 'exhausted' },
	'succession-struggle': { ca: 'lluita per la successió', en: 'succession struggle' },
	augments: { ca: 'Augmenta', en: 'Increase' },
	insurrection: { ca: 'Insurrecció', en: 'Insurrection' },
	celebration: { ca: 'Celebració', en: 'Celebration' },
	'execution-phase': { ca: "Fase d'execució", en: 'Execution phase' },
	'playing-order': { ca: 'Ordre de joc', en: 'Playing order' },
	'kingdom-member': undefined,
	'kingdom-members': undefined,
	'kingdom-stat-friction': undefined,
	'danger-bag': { ca: 'Bossa de perill', en: 'Danger bag' },
	'danger-bags': { ca: 'Bosses de perill', en: 'Danger bags' },
	'half-rounding-down': { ca: '½↓', en: '½↓' },
	'half-rounding-up': { ca: '½↑', en: '½↑' },
	'third-rounding-up': { ca: '⅓↑', en: '⅓↑' },
	'third-rounding-down': { ca: '⅓↓', en: '⅓↓' },
	kingdom: undefined,
	kingdoms: undefined,
	player: undefined,
	players: undefined,
	visible: undefined,
	hidden: undefined,
	permanent: undefined,
	action: undefined,
	secret: undefined,
	indication: undefined,
	reaction: undefined,
	reactions: { ca: 'reaccions', en: 'reactions' },
	constant: undefined,
	vigilance: undefined,
	...propertyData,
	...officeTitleData
} satisfies Record<string, LocalizedText | undefined>;

export type Keyword = keyof typeof keywords;

/** Resolves a keyword's display label, or undefined when the keyword is icon-only. */
export function getKeywordLabel(keyword: Keyword, locale: Locale): string | undefined {
	const value = keywords[keyword];
	return value ? translate(value, locale) : undefined;
}

export { officeTypes };
