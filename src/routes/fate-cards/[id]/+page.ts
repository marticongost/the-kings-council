import { sectionCard, sectionCards } from '#lib/cardroutes';
import { error } from '@sveltejs/kit';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () =>
	sectionCards('fate-cards').map((card) => ({ id: card.id }));

export const load: PageLoad<{ id: string; title: string }> = ({ params }) => {
	const card = sectionCard('fate-cards', params.id);
	if (!card) {
		error(404, `Unknown card: ${params.id}`);
	}
	return { id: card.id, title: card.title };
};
