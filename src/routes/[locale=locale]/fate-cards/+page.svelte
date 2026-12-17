<script lang="ts">
	import CardBrowser from '#lib/components/CardBrowser.svelte';
	import { sectionCards } from '#lib/cardroutes';
	import { getLocale } from '#lib/context/locale';

	const locale = $derived(getLocale());
	const cards = $derived(sectionCards('fate-cards', locale));
</script>

<CardBrowser {cards} />
