import { namespaceSvgIds } from '#lib/assets/svg';
import { getCardBackTitle, type CardBackType } from '#lib/cardbacks';
import type { Locale } from '#lib/i18n/locales';

// Load the card back artwork as raw SVG text so it can be inlined into the printable sheet.
// Inlining renders the artwork in the page's own document, where webfonts and variable font
// settings behave normally, unlike SVGs loaded as external images.
const cardBackSvgs = import.meta.glob('/static/svg/card-back-backgrounds/*.svg', {
	query: '?raw',
	import: 'default',
	eager: true
});

const rawCardBackSvgs = new Map<CardBackType, string>();

for (const [key, value] of Object.entries(cardBackSvgs)) {
	const type = key.replace('/static/svg/card-back-backgrounds/', '').replace(/\.svg$/, '');
	rawCardBackSvgs.set(type as CardBackType, value);
}

/** The content between the outer `<svg>` tags, for use inside a nested `<svg>` or `<symbol>`. */
function innerSvg(raw: string): string {
	const opening = /<svg\b(?:[^>"']|"[^"]*"|'[^']*')*>/.exec(raw);
	if (!opening) return '';
	const close = raw.lastIndexOf('</svg>');
	return raw.slice(opening.index + opening[0].length, close);
}

/** The `viewBox` of a card back's SVG artwork, for sizing containers that inline it. */
export function getCardBackViewBox(type: CardBackType): string {
	const raw = rawCardBackSvgs.get(type);
	const viewBox = raw && /\bviewBox="([^"]+)"/.exec(raw)?.[1];
	if (viewBox) return viewBox;

	const width = raw && /\bwidth="([\d.]+)/.exec(raw)?.[1];
	const height = raw && /\bheight="([\d.]+)/.exec(raw)?.[1];
	return width && height ? `0 0 ${width} ${height}` : '0 0 63 88';
}

function escapeXml(text: string): string {
	return text
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;');
}

/** Replaces the baked-in Catalan label of a card back SVG with the localized title. */
function localizeSvg(raw: string, type: CardBackType, locale: Locale): string {
	const label = escapeXml(getCardBackTitle(type, locale));
	return raw.replace(/(<tspan\b[^>]*>)[\s\S]*?(<\/tspan>)/, (_match, open, close) => {
		return `${open}${label}${close}`;
	});
}

const innerCache = new Map<string, string>();
const fullCache = new Map<string, string>();

/** The inlined artwork of a card back, with localized label and namespaced ids. */
export function getCardBackArtwork(type: CardBackType, locale: Locale): string {
	const cacheKey = `${type}:${locale}`;
	const cached = innerCache.get(cacheKey);
	if (cached !== undefined) return cached;

	const raw = rawCardBackSvgs.get(type);
	const inner = raw
		? namespaceSvgIds(localizeSvg(innerSvg(raw), type, locale), `card-back-${type}-${locale}`)
		: '';
	innerCache.set(cacheKey, inner);
	return inner;
}

/** The complete card back SVG with localized label, sized to fill its container. */
export function getCardBackSvg(type: CardBackType, locale: Locale): string {
	const cacheKey = `${type}:${locale}`;
	const cached = fullCache.get(cacheKey);
	if (cached !== undefined) return cached;

	const raw = rawCardBackSvgs.get(type);
	const localized = raw ? localizeSvg(raw, type, locale) : '';
	const sized = localized.replace(/<svg\b([^>]*)>/, (_match, attributes: string) => {
		const cleaned = attributes
			.replace(/\swidth="[^"]*"/, ' width="100%"')
			.replace(/\sheight="[^"]*"/, ' height="100%"')
			.replace(/\spreserveAspectRatio="[^"]*"/, '');
		return `<svg${cleaned} preserveAspectRatio="none">`;
	});
	const svg = sized ? namespaceSvgIds(sized, `card-back-${type}-${locale}`) : '';
	fullCache.set(cacheKey, svg);
	return svg;
}
