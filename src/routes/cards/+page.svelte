<script lang="typescript">
	import CardBrowser from '#lib/components/CardBrowser.svelte';
	import { sectionCards } from '#lib/cardroutes';

	const cards = sectionCards('cards');
</script>

<CardBrowser {cards} />
