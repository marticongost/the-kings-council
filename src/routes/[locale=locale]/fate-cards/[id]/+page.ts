import { sectionCard, sectionCards } from '#lib/cardroutes';
import { locales, type Locale } from '#lib/i18n/locales';
import { error } from '@sveltejs/kit';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () =>
	locales.flatMap((locale) =>
		sectionCards('fate-cards', locale).map((card) => ({ locale, id: card.id }))
	);

export const load: PageLoad<{ id: string; title: string }> = ({ params }) => {
	const locale = params.locale as Locale;
	const card = sectionCard('fate-cards', params.id, locale);
	if (!card) {
		error(404, `Unknown card: ${params.id}`);
	}
	return { id: card.id, title: card.title };
};
