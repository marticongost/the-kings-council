import { cardBackTypes, isCardBackType, type CardBackType } from '#lib/cardbacks';
import { locales } from '#lib/i18n/locales';
import { error } from '@sveltejs/kit';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () =>
	locales.flatMap((locale) => cardBackTypes.map((type) => ({ locale, type })));

export const load: PageLoad<{ type: CardBackType }> = ({ params }) => {
	if (!isCardBackType(params.type)) {
		error(404, `Unknown card back type: ${params.type}`);
	}
	return { type: params.type };
};
