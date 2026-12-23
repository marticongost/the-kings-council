<script lang="ts">
	import { getCardBackArtwork, getCardBackViewBox } from '#lib/cardback-artwork';
	import LawRowBoard from '#lib/components/LawRowBoard.svelte';
	import { getLocale } from '#lib/context/locale';
	import { lawRowBrackets, lawSlotLayout, splitLawSlots } from '#lib/models/lawrow';

	const locale = $derived(getLocale());
	const lawCardBack = $derived(getCardBackArtwork('law', locale));
	const lawCardBackViewBox = $derived(getCardBackViewBox('law'));
	const lawCardBackSymbol = 'law-row-board-card-back';

	const boards = lawRowBrackets.map((bracket) => ({
		bracket,
		pages: splitLawSlots(lawSlotLayout(bracket.size))
	}));
</script>

<svg width="0" height="0" aria-hidden="true" style="position: absolute">
	<defs>
		<symbol id={lawCardBackSymbol} viewBox={lawCardBackViewBox} preserveAspectRatio="none">
			<!-- eslint-disable-next-line svelte/no-at-html-tags -- Rendering trusted SVG from internal assets -->
			{@html lawCardBack}
		</symbol>
	</defs>
</svg>

<div class="boards">
	{#each boards as { bracket, pages } (bracket.minPlayers)}
		{#each pages as slots, pageIndex (pageIndex)}
			<LawRowBoard
				{bracket}
				{slots}
				cardBackSymbol={lawCardBackSymbol}
				cardBackViewBox={lawCardBackViewBox}
				part={pages.length > 1 ? { index: pageIndex, count: pages.length } : undefined}
			/>
		{/each}
	{/each}
</div>

<style>
	.boards {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1rem;
	}

	@media print {
		@page {
			size: A4 landscape;
			margin: 0;
		}

		.boards {
			gap: 0;
		}
	}
</style>
