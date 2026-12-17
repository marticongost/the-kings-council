<script lang="ts" module>
	import * as css from '#lib/styles';

	const getStyles = css.declare({
		cardGrid: css.cards.listing,
		cardLink: {
			display: 'block',
			color: 'inherit',
			textDecoration: 'none',
			'&:focus-visible': {
				outline: css.focus.outline,
				outlineOffset: '2px'
			}
		}
	});

	const styles = getStyles();
</script>

<script lang="ts">
	import { standardAttributes, type StandardAttributeProps } from '#lib/components/utils';
	import type { Card } from '#lib/models/cards';
	import { getCardSize, CardSize } from '#lib/styles/cards';
	import { getCardSheetLayout, splitIntoSheets } from '#lib/cardsheets';
	import CardFront from './CardFront.svelte';
	import CardSheet from './CardSheet.svelte';
	import { cardHref } from '#lib/cardroutes';
	import { getLocale } from '#lib/context/locale';

	interface Props extends StandardAttributeProps {
		cards: Array<Card>;
	}

	const { cards, style, ...attributes }: Props = $props();
	const locale = $derived(getLocale());

	/** Cards of different types can have different widths, so the whole listing uses the widest. */
	const columnWidth = $derived(
		cards.reduce(
			(widest, card) => Math.max(widest, getCardSize(card.type).width),
			css.cards.tall.width
		)
	);
	const columnEmWidth = $derived(
		cards.reduce(
			(widest, card) => Math.max(widest, getCardSize(card.type).widthEm),
			css.cards.tall.widthEm
		)
	);
	const rowHeight = $derived(
		cards.reduce(
			(tallest, card) => Math.max(tallest, getCardSize(card.type).height),
			css.cards.tall.height
		)
	);
	const listingStyle = $derived(
		`${css.cards.listingColumnWidth}: ${columnWidth}mm; ${css.cards.listingEmWidth}: ${columnEmWidth}${style ? `; ${style}` : ''}`
	);

	const sheetLayout = $derived(getCardSheetLayout(new CardSize(columnWidth, rowHeight)));
	const sheets = $derived(splitIntoSheets(cards, sheetLayout.count));
</script>

<div {...standardAttributes({ ...attributes, style: listingStyle }, styles.cardGrid)}>
	{#each sheets as sheetCards, index (index)}
		<CardSheet layout={sheetLayout} cardCount={sheetCards.length}>
			{#each sheetCards as card (card.id)}
				<a class={styles.cardLink} href={cardHref(card, locale)}>
					<CardFront {card} />
				</a>
			{/each}
		</CardSheet>
	{/each}
</div>
