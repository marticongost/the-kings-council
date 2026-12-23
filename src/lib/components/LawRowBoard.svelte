<script lang="ts" module>
	import * as css from '#lib/styles';
	import { getCardSize } from '#lib/styles/cards';

	const lawCard = getCardSize('law');
	const cardWidth = `${lawCard.width}mm`;
	const cardHeight = `${lawCard.height}mm`;

	const boardPaddingHorizontalMm = 10;
	const boardPaddingVerticalMm = 6;
	const indicatorSizeMm = 5.6;
	const headerGapMm = 4;
	const slotGapMm = 3;
	const slotLabelHeightMm = 6;
	const slotVerticalGapMm = 1.5;
	const boardHeightMm =
		2 * boardPaddingVerticalMm +
		indicatorSizeMm +
		headerGapMm +
		slotLabelHeightMm +
		slotVerticalGapMm +
		lawCard.height;

	const getStyles = css.declare({
		board: {
			position: 'relative',
			display: 'flex',
			flexDirection: 'column',
			height: `${boardHeightMm}mm`,
			boxSizing: 'border-box',
			margin: '0 auto',
			padding: `${boardPaddingVerticalMm}mm ${boardPaddingHorizontalMm}mm`,
			backgroundColor: css.palette.white,
			color: css.text.regularColor,
			fontFamily: css.fonts.text,
			breakInside: 'avoid',
			pageBreakInside: 'avoid',
			printColorAdjust: 'exact',
			WebkitPrintColorAdjust: 'exact',
			overflow: 'hidden',
			border: `1px dotted ${css.palette.linen}`,
			'@media print': {
				border: 'none',
				breakAfter: 'page',
				'&:last-child': {
					breakAfter: 'auto'
				}
			},
			'&:after': {
				content: "''",
				...css.document.compactSurface,
				position: 'absolute',
				left: 'var(--join-shadow-left, 0)',
				top: 0,
				right: 'var(--join-shadow-right, 0)',
				bottom: 0,
				pointerEvents: 'none',
				backgroundColor: 'transparent',
				border: 'none'
			}
		},
		header: {
			flex: 'none',
			display: 'flex',
			alignItems: 'center',
			minHeight: `${indicatorSizeMm}mm`,
			marginBottom: `${headerGapMm}mm`
		},
		players: {
			display: 'flex',
			alignItems: 'center',
			gap: '1.6mm',
			fontFamily: css.fonts.heading,
			fontWeight: 'bold',
			fontSize: `${indicatorSizeMm}mm`,
			lineHeight: 1,
			color: css.palette.wood,
			opacity: 0.5,
			whiteSpace: 'nowrap'
		},
		row: {
			flex: '1 1 auto',
			minHeight: 0,
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
			gap: `${slotGapMm}mm`
		},
		slot: {
			flex: 'none',
			width: cardWidth,
			display: 'flex',
			flexDirection: 'column',
			alignItems: 'stretch',
			gap: `${slotVerticalGapMm}mm`
		},
		slotLabel: {
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
			gap: '1mm',
			minHeight: `${slotLabelHeightMm}mm`,
			fontSize: '4.2mm',
			fontWeight: 700,
			lineHeight: 1,
			color: css.palette.wood,
			whiteSpace: 'nowrap'
		},
		powerIcon: {
			height: '1.15em',
			width: 'auto'
		},
		slotArea: {
			width: cardWidth,
			height: cardHeight,
			overflow: 'hidden',
			'& > svg': {
				display: 'block',
				width: '100%',
				height: '100%'
			}
		}
	});

	const styles = getStyles();
</script>

<script lang="ts">
	import { getLocale } from '#lib/context/locale';
	import { translate } from '#lib/i18n/localized';
	import type { LawRowBracket, LawSlot } from '#lib/models/lawrow';
	import InlineSvg from './InlineSvg.svelte';
	import { standardAttributes, type StandardAttributeProps } from './utils';

	interface Props extends StandardAttributeProps {
		bracket: LawRowBracket;
		slots: ReadonlyArray<LawSlot>;
		cardBackSymbol: string;
		cardBackViewBox: string;
		/** Position of this page when the board is split across several pieces. */
		part?: { index: number; count: number };
	}

	type SlotKind = 'expiration' | 'regular' | 'cost';

	const { bracket, slots, cardBackSymbol, cardBackViewBox, part, ...attributes }: Props = $props();

	const locale = $derived(getLocale());
	const t = (ca: string, en: string) => translate({ ca, en }, locale);

	const playerRange = $derived(
		bracket.maxPlayers === undefined
			? `${bracket.minPlayers}+`
			: `${bracket.minPlayers}–${bracket.maxPlayers}`
	);
	const continuesLeft = $derived(part !== undefined && part.index > 0);
	const continuesRight = $derived(part !== undefined && part.index < part.count - 1);
	const paddingLeftMm = $derived(continuesLeft ? slotGapMm / 2 : boardPaddingHorizontalMm);
	const paddingRightMm = $derived(continuesRight ? slotGapMm / 2 : boardPaddingHorizontalMm);
	const boardWidthMm = $derived(
		slots.length * lawCard.width +
			Math.max(0, slots.length - 1) * slotGapMm +
			paddingLeftMm +
			paddingRightMm
	);
	const sectionAttributes = $derived(
		standardAttributes(
			{
				...attributes,
				style: [
					`width: ${boardWidthMm}mm`,
					`padding: ${boardPaddingVerticalMm}mm ${paddingRightMm}mm ${boardPaddingVerticalMm}mm ${paddingLeftMm}mm`,
					continuesLeft ? 'border-left: none' : '',
					continuesRight ? 'border-right: none' : '',
					continuesLeft ? '--join-shadow-left: -2em' : '',
					continuesRight ? '--join-shadow-right: -2em' : ''
				]
					.filter(Boolean)
					.join('; ')
			},
			styles.board
		)
	);

	function slotKind(slot: LawSlot): SlotKind {
		if (slot.expiration) return 'expiration';
		if (slot.powerCost > 0) return 'cost';
		return 'regular';
	}
</script>

<section {...sectionAttributes}>
	<header class={styles.header}>
		<span class={styles.players}>
			<InlineSvg
				src="keywords/players.svg"
				style={`--svg-width: ${indicatorSizeMm}mm; --svg-height: ${indicatorSizeMm}mm`}
				role="img"
				aria-label={t('Jugadors', 'Players')}
			/>
			<span>
				{playerRange}{part ? ` (${part.index + 1}/${part.count})` : ''}
			</span>
		</span>
	</header>

	<div class={styles.row}>
		{#each slots as slot (slot.index)}
			{@const kind = slotKind(slot)}
			<div class={styles.slot} data-slot={kind}>
				<div class={styles.slotArea}>
					<svg viewBox={cardBackViewBox} preserveAspectRatio="none" aria-hidden="true">
						<use href={`#${cardBackSymbol}`} width="100%" height="100%" />
					</svg>
				</div>
				<div class={styles.slotLabel}>
					{#if slot.expiration}
						<InlineSvg
							src="ui/discard.svg"
							style="--svg-width: 5.5mm; --svg-height: 5.5mm"
							role="img"
							aria-label={t('Caduca', 'Expires')}
						/>
					{:else if slot.powerCost > 0}
						<span>+{slot.powerCost}</span>
						<InlineSvg
							class={styles.powerIcon}
							src="resources/power.svg"
							role="img"
							aria-label={t(`+${slot.powerCost} poder`, `+${slot.powerCost} power`)}
						/>
					{/if}
				</div>
			</div>
		{/each}
	</div>
</section>
