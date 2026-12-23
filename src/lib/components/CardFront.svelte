<script lang="ts" module>
	import * as css from '#lib/styles';
	import { getCardBackgroundName } from '#lib/cardattributes';

	const cardSize = css.cards.tall;
	const fateCardSize = css.cards.tarot;

	const { is } = css.traits<CardType>(...cardTypes);

	// The header is 30mm tall on the standard card; it scales with the card width.
	const headerHeight = (size: css.cards.CardSize) => size.cwEm((30 / cardSize.width) * 100);

	// The title band is 9.4mm tall, expressed relative to the card width so it scales with it.
	const titleHeight = cardSize.cwEm((9.4 / cardSize.width) * 100);

	// The footer is 8mm tall, expressed relative to the card width so it scales with it.
	const footerHeight = cardSize.cwEm((8 / cardSize.width) * 100);

	// Fate card artwork is generated at 3:2. It is painted underneath the card background, so
	// the type's band and its zigzag edge are drawn over the top of it while the artwork shows
	// through below the notches. It hangs 5% of the card width below the top so that the band
	// covers less of it, and the header spans it so that the body starts at its lower edge.
	const fateArtworkHeight = fateCardSize.cwEm((2 / 3) * 100);
	const fateArtworkOffset = fateCardSize.cwEm(15);
	const fateCardBackground = {
		...fateCardSize.emDimensions(),
		backgroundSize: `100% auto, 100% ${fateArtworkHeight}`,
		backgroundPosition: `0 0, 0 ${fateArtworkOffset}`
	};
	const fateCard = {
		[is('crisis')]: fateCardBackground,
		[is('event')]: fateCardBackground
	};
	const fateHeader = {
		[is('crisis')]: { height: `calc(${fateArtworkHeight} + ${fateArtworkOffset})` },
		[is('event')]: { height: `calc(${fateArtworkHeight} + ${fateArtworkOffset})` }
	};

	const getStyles = css.declare({
		card: {
			...css.column(),
			position: 'relative',
			fontFamily: css.fonts.text,
			backgroundColor: css.palette.white,
			color: css.text.regularColor,
			backgroundSize: '100% auto',
			backgroundRepeat: 'no-repeat',
			overflow: 'hidden',
			...cardSize.emDimensions(),
			...fateCard,
			'@media screen': {
				boxShadow: `0 0 1em rgba(0,0,0,0.4)`
			}
		},
		header: {
			...css.column(),
			position: 'relative',
			color: css.palette.white,
			height: headerHeight(cardSize),
			...fateHeader,
			[is('office')]: {
				height: titleHeight,
				justifyContent: 'center'
			}
		},
		title: {
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
			height: titleHeight,
			width: '100%',
			fontWeight: 900,
			margin: 0,
			textAlign: 'center',
			textShadow: '0 0 0.2em rgba(0,0,0,0.3)'
		},
		iconFrame: {
			position: 'relative',
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
			// Span the card so the icon's percentage width resolves against the card width
			// instead of the icon's intrinsic size, which would cap it on scaled-up cards.
			width: '100%',
			[is('office')]: {
				position: 'absolute',
				left: 0,
				top: 0,
				width: cardSize.cwEm(20),
				height: cardSize.cwEm(20)
			}
		},
		icon: {
			position: 'relative',
			width: '19%',
			height: 'auto',
			zIndex: 2,
			color: css.palette.white,
			filter: 'drop-shadow(0 0 0.2em rgba(0,0,0,0.3))',
			[is('office')]: {
				width: '60%',
				top: '-10%'
			},
			[is('house')]: {
				width: '25%'
			}
		},
		body: {
			...css.column('0.3em'),
			padding: css.spacing.sm,
			flex: '1 1 auto',
			[is('office')]: {
				paddingTop: css.spacing.md
			}
		},
		notice: {
			fontStyle: 'italic',
			fontSize: '0.7em',
			lineHeight: '1em',
			marginBottom: css.spacing.xs
		},
		footer: {
			...css.row('sm'),
			...css.hpadding('sm'),
			height: footerHeight,
			backgroundColor: css.palette.carrara,
			boxShadow: `-1em 0 1em ${css.palette.wood}40`
		},
		discardBonus: {
			opacity: 0.7,
			marginLeft: 'auto'
		},
		properties: {
			margin: 0,
			listStyleType: 'none',
			color: css.text.subtleColor,
			lineHeight: '1em'
		},
		propertyEntry: {
			margin: 0,
			fontSize: '0.8em',
			display: 'inline',
			'&:not(:last-child):after': {
				content: '", "'
			}
		},
		statusIcons: {
			display: 'flex',
			alignItems: 'center',
			gap: css.spacing.xs
		},
		statusIcon: {
			opacity: '0.8'
		}
	});

	function getBackgroundImage(card: Card, artwork: string | undefined): string {
		const background = `url(/svg/card-backgrounds/${getCardBackgroundName(card)}.svg)`;
		return artwork ? `${background}, url(${artwork})` : background;
	}
</script>

<script lang="ts">
	import { standardAttributes, type StandardAttributeProps } from '#lib/components/utils';
	import { getCardImage } from '#lib/assets/img';
	import { cardTypes, isFateCard, type Card, type CardType } from '#lib/models/cards';
	import CapabilityDisplay from './CapabilityDisplay.svelte';
	import InlineSvg from './InlineSvg.svelte';
	import { getCardIcon } from '#lib/cardattributes';
	import CostDisplay from './CostDisplay.svelte';
	import CrisisDetails from './CrisisDetails.svelte';
	import EffectsText from './EffectsText.svelte';

	interface Props extends StandardAttributeProps {
		card: Card;
	}

	const { card, ...attributes }: Props = $props();
	const icon = $derived(getCardIcon(card));
	const styles = $derived(getStyles(card.type));
	const artwork = $derived(isFateCard(card) ? getCardImage(card.id) : undefined);
</script>

<div
	{...standardAttributes(attributes, styles.card)}
	data-card-id={card.id}
	data-type={card.type}
	style:background-image={getBackgroundImage(card, artwork)}
>
	<div class={styles.header}>
		<div class={styles.title}>{card.title}</div>
		{#if !isFateCard(card)}
			<div class={styles.iconFrame}>
				<InlineSvg class={styles.icon} src={icon} />
			</div>
		{/if}
	</div>
	<div class={styles.body}>
		{#if card.notice}
			<div class={styles.notice}>
				<EffectsText effects={card.notice} />
			</div>
		{/if}
		{#if card.type === 'crisis'}
			<CrisisDetails crisis={card} />
		{/if}
		{#each card.capabilities as capability, index (index)}
			<CapabilityDisplay {capability} />
		{/each}
	</div>
	<div class={styles.footer}>
		{#if card.hidden || card.permanent}
			<div class={styles.statusIcons}>
				{#if card.hidden}
					<InlineSvg class={styles.statusIcon} src="keywords/hidden.svg" />
				{/if}
				{#if card.permanent}
					<InlineSvg class={styles.statusIcon} src="keywords/permanent.svg" />
				{/if}
			</div>
		{/if}
		<ul class={styles.properties}>
			{#each card.properties as property (property.id)}
				<li class={styles.propertyEntry}>{property.title}</li>
			{/each}
		</ul>
		{#if card.type === 'tactic' && !card.discardBonus.empty()}
			<CostDisplay class={styles.discardBonus} cost={card.discardBonus} />
		{/if}
	</div>
</div>
