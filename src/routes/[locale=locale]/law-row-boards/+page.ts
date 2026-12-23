import { locales } from '#lib/i18n/locales';
import type { EntryGenerator } from './$types';

export const entries: EntryGenerator = () => locales.map((locale) => ({ locale }));

// The boards fill each A4 page, without the document column.
export function load() {
	return { fullBleed: true };
}
