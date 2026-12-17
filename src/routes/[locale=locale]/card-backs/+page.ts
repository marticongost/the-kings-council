import { cardBackTypes } from '#lib/cardbacks';
import { locales, type Locale } from '#lib/i18n/locales';
import { localizedPath } from '#lib/i18n/paths';
import { redirect } from '@sveltejs/kit';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => locales.map((locale) => ({ locale }));

export const load: PageLoad = ({ params }) => {
	const locale = params.locale as Locale;
	redirect(307, localizedPath(locale, `/card-backs/${cardBackTypes[0]}`));
};
