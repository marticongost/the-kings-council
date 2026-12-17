<script lang="ts" module>
	import * as css from '#lib/styles';
	import { cardTypes, type Card, type CardType } from '#lib/models/cards';
	import type { CardBackType } from '#lib/cardbacks';

	const { is } = css.traits<CardType>(...cardTypes);

	const fateCard = {
		[is('crisis')]: css.cards.tarot.dimensions(),
		[is('event')]: css.cards.tarot.dimensions()
	};

	const getStyles = css.declare({
		cardBack: {
			...css.cards.tall.dimensions(),
			...fateCard,
			overflow: 'hidden',
			'& > svg': {
				display: 'block',
				width: '100%',
				height: '100%'
			}
		}
	});

	function cardBackTypeOf(card: Card): CardBackType | undefined {
		if (card.type === 'goal') {
			return `${card.goalType}-goal`;
		}
		if (card.type === 'event' || card.type === 'crisis') {
			return 'fate';
		}
		if (card.type === 'common') {
			// Common action cards have no dedicated back artwork.
			return undefined;
		}
		return card.type;
	}
</script>

<script lang="ts">
	import { standardAttributes, type StandardAttributeProps } from '#lib/components/utils';
	import { getCardBackSvg } from '#lib/cardback-artwork';
	import { getLocale } from '#lib/context/locale';

	interface Props extends StandardAttributeProps {
		card: Card;
	}

	const { card, ...attributes }: Props = $props();
	const locale = $derived(getLocale());
	const type = $derived(cardBackTypeOf(card));
	const artwork = $derived(type ? getCardBackSvg(type, locale) : '');
	const styles = $derived(getStyles(card.type));
</script>

<div {...standardAttributes(attributes, styles.cardBack)} data-type={card.type}>
	{#if artwork}
		<!-- eslint-disable-next-line svelte/no-at-html-tags -- Trusted SVG from internal assets -->
		{@html artwork}
	{/if}
</div>
