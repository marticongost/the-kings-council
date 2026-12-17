import { locales } from '#lib/i18n/locales';
import type { EntryGenerator } from './$types';

export const entries: EntryGenerator = () => locales.map((locale) => ({ locale }));

// The sheets spread over the whole viewport width instead of the document width.
export function load() {
	return { fullBleed: true };
}
