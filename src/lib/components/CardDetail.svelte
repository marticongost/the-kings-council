<script lang="ts" module>
	import * as css from '#lib/styles';

	const getStyles = css.declare({
		detail: {
			...css.column('md'),
			alignItems: 'center',
			paddingBottom: css.spacing.xl,
			'@media print': {
				padding: 0
			}
		},
		cardStage: {
			display: 'flex',
			justifyContent: 'center',
			width: '100%'
		},
		backLink: {
			color: css.text.linkColor,
			fontWeight: 700,
			'&:hover': {
				color: css.text.linkHoverColor,
				textDecoration: 'underline'
			},
			'&:focus-visible': {
				outline: css.focus.outline,
				outlineOffset: '2px'
			},
			'@media print': {
				display: 'none'
			}
		}
	});

	const styles = getStyles();
</script>

<script lang="ts">
	import { standardAttributes, type StandardAttributeProps } from '#lib/components/utils';
	import CardFront from '#lib/components/CardFront.svelte';
	import type { Card } from '#lib/models/cards';
	import { getCardSize } from '#lib/styles/cards';

	interface Props extends StandardAttributeProps {
		card: Card;
	}

	const { card, ...attributes }: Props = $props();

	const cardSize = $derived(getCardSize(card.type));
	/** Scales the card up on wide screens while keeping it within narrow viewports. */
	const cardFontSize = $derived(`min(1.5em, ${(92 / cardSize.widthEm).toFixed(4)}vw)`);
</script>

<div {...standardAttributes(attributes, styles.detail)}>
	<div class={styles.cardStage} style:font-size={cardFontSize}>
		<CardFront {card} />
	</div>
</div>
