import { cache } from '@emotion/css';
import createEmotionServer from '@emotion/server/create-instance';
import type { Handle } from '@sveltejs/kit/hooks';
import { fallbackLocale } from '#lib/i18n/locales';
import { localeFromPathname } from '#lib/i18n/paths';

const { extractCritical } = createEmotionServer(cache);

const emotionHandle: Handle = ({ event, resolve }) => {
	const locale = localeFromPathname(event.url.pathname) ?? fallbackLocale;
	return resolve(event, {
		transformPageChunk: ({ html, done }) => {
			let chunk = html.replace('%locale%', locale);
			if (!done) return chunk;
			const { css, ids } = extractCritical(chunk);
			if (!css) return chunk;
			chunk = chunk.replace(
				'</head>',
				`<style data-emotion="${cache.key} ${ids.join(' ')}">${css}</style></head>`
			);
			return chunk;
		}
	});
};

export const handle = emotionHandle;
