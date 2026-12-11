<script lang="ts" module>
	import * as css from '#lib/styles';

	const getStyles = css.declare({
		cards: css.cards.listing
	});

	const styles = getStyles();
</script>

<script lang="ts">
	import CardSheet from '#lib/components/CardSheet.svelte';
	import PlotResolutionCard from '#lib/components/PlotResolutionCard.svelte';
	import { getCardSheetLayout, splitIntoSheets } from '#lib/cardsheets';
	import { plotResolutionCards } from '#lib/plot-cards';

	const cardSize = css.cards.miniPortrait;

	/** Cards are printed on A4 sheets, so the listing is paginated like the other card pages. */
	const layout = getCardSheetLayout(cardSize);
	const cards = plotResolutionCards.map((card, index) => ({ card, number: index + 1 }));
	const sheets = splitIntoSheets(cards, layout.count);

	const listingStyle = `${css.cards.listingColumnWidth}: ${cardSize.width}mm; ${css.cards.listingEmWidth}: ${cardSize.widthEm}`;
</script>

<div class={styles.cards} style={listingStyle}>
	{#each sheets as sheetCards, index (index)}
		<CardSheet {layout} cardCount={sheetCards.length}>
			{#each sheetCards as { card, number } (number)}
				<PlotResolutionCard {card} {number} />
			{/each}
		</CardSheet>
	{/each}
</div>
