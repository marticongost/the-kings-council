<script lang="ts" module>
	import * as css from '#lib/styles';
	import { plotDifferences, plotDeckSize } from '#lib/plot-cards';

	const cardSize = css.cards.miniPortrait;

	const getStyles = css.declare({
		card: {
			...cardSize.emDimensions(),
			boxSizing: 'border-box',
			display: 'flex',
			flexDirection: 'column',
			backgroundImage: `url(/svg/card-backgrounds/plot.svg)`,
			backgroundSize: '100% 100%',
			backgroundRepeat: 'no-repeat',
			color: css.palette.linen,
			fontFamily: css.fonts.text,
			overflow: 'hidden',
			printColorAdjust: 'exact',
			WebkitPrintColorAdjust: 'exact',
			'@media screen': {
				boxShadow: '0 0 0.5em rgba(0,0,0,0.45)'
			}
		},
		header: {
			...css.row(),
			padding: css.spacing.md,
			alignItems: 'center',
			lineHeight: 1,
			height: '7mm'
		},
		title: {
			fontFamily: css.fonts.heading,
			fontWeight: 'bold',
			fontSize: '0.7em'
		},
		number: {
			fontFamily: css.fonts.heading,
			fontSize: '0.55em',
			color: `${css.palette.thatch}88`,
			marginLeft: 'auto'
		},
		rows: {
			...css.column(),
			...css.hpadding('md'),
			justifyContent: 'space-between',
			flex: '1 1 auto',
			paddingBottom: css.spacing.sm
		},
		row: {
			...css.row('xs'),
			alignItems: 'stretch'
		},
		cell: {
			...css.hpadding('md'),
			...css.vpadding('sm'),
			...css.row('sm'),
			backgroundColor: 'rgba(0,0,0,0.3)'
		},
		difference: {
			justifyContent: 'center',
			flex: '0 0 35%',
			fontFamily: css.fonts.heading,
			fontWeight: 'bold',
			fontSize: '0.8em',
			lineHeight: 1
		},
		symbols: {
			flex: '1 1 auto',
			"&[data-detected='false'][data-success='true']": {
				backgroundColor: `${css.palette.green}33`
			},
			"&[data-detected='true'][data-success='true']": {
				backgroundColor: `${css.palette.twine}33`
			},
			"&[data-detected='false'][data-success='false']": {
				backgroundColor: `${css.palette.buccaneer}33`
			},
			"&[data-detected='true'][data-success='false']": {
				backgroundColor: `${css.palette.purple}33`
			}
		},
		icon: {
			'--svg-height': '0.7em',
			'--svg-width': 'auto',
			filter: 'drop-shadow(0 0 0.15em rgba(0,0,0,0.6))'
		}
	});
</script>

<script lang="ts">
	import InlineSvg from '#lib/components/InlineSvg.svelte';
	import Text from '#lib/components/Text.svelte';
	import { standardAttributes, type StandardAttributeProps } from '#lib/components/utils';
	import { getLocale } from '#lib/context/locale';
	import { translate } from '#lib/i18n/localized';
	import type { PlotOutcome, PlotResolutionCard } from '#lib/plot-cards';
	import { cx } from '@emotion/css';

	interface Props extends StandardAttributeProps {
		card: PlotResolutionCard;
		/** Position of the card in the deck, shown in the header as a reference. */
		number: number;
	}

	const { card, number, ...attributes }: Props = $props();
	const locale = $derived(getLocale());

	const rows = $derived(
		plotDifferences.map((difference, index) => ({ difference, outcome: card[index] }))
	);

	const successLabel = (outcome: PlotOutcome) =>
		outcome.success
			? translate({ ca: 'El complot té èxit', en: 'The plot succeeds' }, locale)
			: translate({ ca: 'El complot fracassa', en: 'The plot fails' }, locale);

	const detectionLabel = (outcome: PlotOutcome) =>
		outcome.detected
			? translate({ ca: "L'actor detecta el complot", en: 'The actor detects the plot' }, locale)
			: translate({ ca: 'El complot passa desapercebut', en: 'The plot goes unnoticed' }, locale);

	const signed = (value: number) => (value > 0 ? `+${value}` : `${value}`);
	const styles = getStyles();
</script>

<div {...standardAttributes(attributes, styles.card)}>
	<div class={styles.header}>
		<span class={styles.title}><Text ca="Complot" en="Plot" /></span>
		<span class={styles.number}>{number}/{plotDeckSize}</span>
	</div>

	<div class={styles.rows}>
		{#each rows as { difference, outcome } (difference)}
			<div class={styles.row}>
				<div class={cx(styles.cell, styles.difference)}>{signed(difference)}</div>
				<div
					class={cx(styles.cell, styles.symbols)}
					title={`${successLabel(outcome)}. ${detectionLabel(outcome)}.`}
					data-detected={outcome.detected ? 'true' : 'false'}
					data-success={outcome.success ? 'true' : 'false'}
				>
					{#if !outcome.success}
						<InlineSvg class={styles.icon} src="plots/plot-blocked.svg" />
					{/if}
					{#if outcome.detected}
						<InlineSvg class={styles.icon} src="plots/plot-detected.svg" />
					{/if}
				</div>
			</div>
		{/each}
	</div>
</div>
