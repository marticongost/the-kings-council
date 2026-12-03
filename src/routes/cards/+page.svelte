<script lang="typescript">
	import CardBrowser from '#lib/components/CardBrowser.svelte';
	import { cardsCatalog } from '#lib/data/catalog';
	import { isFateCard } from '#lib/models/cards';

	const cards = cardsCatalog
		.all()
		// Common actions are a single reference card, not part of the browsable catalogue.
		.filter((card) => card.type !== 'common' && !isFateCard(card));
</script>

<CardBrowser {cards} />
