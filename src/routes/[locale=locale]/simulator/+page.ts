import { locales } from '#lib/i18n/locales';
import type { EntryGenerator } from './$types';

export const entries: EntryGenerator = () => locales.map((locale) => ({ locale }));

// The simulator spreads its panels over the whole viewport instead of the document width.
export function load() {
	return { fullBleed: true };
}
