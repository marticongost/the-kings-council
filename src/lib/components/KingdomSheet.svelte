<script lang="ts" module>
	import * as css from '#lib/styles';

	const sheetWidth = '210mm';
	const sheetHeightMm = 148.5;
	const sheetHeight = `${sheetHeightMm}mm`;

	const slotSize = '16mm';

	/** Width of the column holding the stat values, shared by the four stat groups. */
	const numbersWidth = '12mm';

	/** Height of every group's header, so that the value rows line up across the groups. */
	const headerHeightMm = 16;
	const headerHeight = `${headerHeightMm}mm`;

	/** Label rows are 0.3 of a stat row, halving the vertical padding around their labels. */
	const boundaryRowRatio = 0.3;

	/** Five stat rows plus the two label rows. */
	const statRowHeightMm = (sheetHeightMm - headerHeightMm) / (5 + 2 * boundaryRowRatio);
	const boundaryRowHeightMm = boundaryRowRatio * statRowHeightMm;

	const cellGap = '1.5mm';

	/** Floating friction arrows, positioned on the row boundaries in the value column. */
	const frictionArrowHeight = 10;
	const frictionArrowWidth = '10.43mm';
	const frictionArrowTop = (boundary: number): string =>
		`${headerHeightMm + boundaryRowHeightMm + (boundary - 1) * statRowHeightMm - frictionArrowHeight / 2}mm`;

	const getStyles = css.declare({
		sheet: {
			position: 'relative',
			display: 'flex',
			flexDirection: 'column',
			width: sheetWidth,
			height: sheetHeight,
			boxSizing: 'border-box',
			margin: '0 auto',
			backgroundColor: css.palette.white,
			color: css.text.regularColor,
			fontFamily: css.fonts.text,
			breakInside: 'avoid',
			pageBreakInside: 'avoid',
			printColorAdjust: 'exact',
			WebkitPrintColorAdjust: 'exact',
			overflow: 'hidden',
			border: `1px dotted ${css.palette.linen}`,
			'&:after': {
				content: "''",
				...css.document.compactSurface,
				position: 'absolute',
				left: 0,
				top: 0,
				right: 0,
				bottom: 0,
				pointerEvents: 'none',
				backgroundColor: 'transparent',
				border: 'none'
			}
		},
		headerRow: {
			flex: 'none',
			height: headerHeight,
			minHeight: 0,
			display: 'flex'
		},
		columnHeader: {
			display: 'flex',
			flexDirection: 'column',
			minWidth: 0,
			alignItems: 'flex-start',
			justifyContent: 'center',
			padding: '0 2.5mm',
			borderBottom: `0.4mm dotted ${css.palette.gurkha}`,
			"&[data-column='value']": {
				flex: 'none',
				width: numbersWidth,
				alignItems: 'center',
				justifyContent: 'center',
				fontSize: '5mm',
				fontWeight: 900,
				lineHeight: 1,
				color: css.palette.gurkha
			},
			"&[data-column='stat']": {
				flex: '1 1 0',
				backgroundColor: css.palette.moonMist,
				borderLeft: `0.4mm dotted ${css.palette.gurkha}`
			}
		},
		statHeaderLabel: {
			fontSize: '1.2em',
			whiteSpace: 'nowrap'
		},
		responsibleOffices: {
			fontSize: '3.4mm',
			fontWeight: 400,
			lineHeight: 1,
			color: `${css.palette.wood}cc`,
			whiteSpace: 'nowrap',
			paddingLeft: '2em'
		},
		row: {
			flex: '1 1 0',
			minHeight: 0,
			display: 'flex',
			'&[data-row="celebration"], &[data-row="insurrection"]': {
				flex: `${boundaryRowRatio} 1 0`
			},
			'&[data-row="celebration"]': {
				backgroundColor: css.palette.white,
				color: css.text.positiveColor,
				borderBottom: `1px solid ${css.palette.moonMist}`
			},
			'&[data-row="insurrection"]': {
				backgroundColor: css.palette.white,
				color: css.text.negativeColor,
				borderTop: `1px solid ${css.palette.moonMist}`
			},
			'&:nth-child(odd) > [data-column="value"]': {
				backgroundColor: css.palette.ivory
			},
			'&:nth-child(odd) > [data-column="stat"]': {
				backgroundColor: css.palette.linen
			}
		},
		cell: {
			flex: '1 1 0',
			minWidth: 0,
			minHeight: 0,
			display: 'flex',
			gap: cellGap,
			padding: '0 2.5mm',
			alignItems: 'center',
			'&[data-column="value"]': {
				flex: 'none',
				width: numbersWidth,
				flexDirection: 'column',
				justifyContent: 'center',
				alignItems: 'center'
			},
			'&[data-column="stat"]': {
				borderLeft: `0.4mm dotted ${css.palette.gurkha}`
			}
		},
		valueNumber: {
			display: 'block',
			textAlign: 'center',
			fontSize: '8mm',
			fontWeight: 900,
			lineHeight: 1,
			color: css.palette.wood
		},
		boundaryLabel: {
			flex: '1 1 0',
			minWidth: 0,
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
			padding: '0 2.5mm',
			fontSize: '3mm',
			fontWeight: 700,
			lineHeight: 1,
			whiteSpace: 'nowrap'
		},
		frictionArrow: {
			position: 'absolute',
			left: 0,
			width: numbersWidth,
			display: 'flex',
			justifyContent: 'center',
			zIndex: 1,
			pointerEvents: 'none',
			'&[data-friction="plus3"]': { top: frictionArrowTop(1) },
			'&[data-friction="plus2"]': { top: frictionArrowTop(2) },
			'&[data-friction="plus1"]': { top: frictionArrowTop(3) },
			'&[data-friction="minus1"]': { top: frictionArrowTop(4) },
			'&[data-friction="minus2"]': { top: frictionArrowTop(5) },
			'&[data-friction="minus3"]': { top: frictionArrowTop(6) }
		},
		slot: {
			flex: 'none',
			width: slotSize,
			height: slotSize,
			boxSizing: 'border-box',
			borderRadius: '100%',
			border: `0.7mm solid ${css.palette.gurkha}66`,
			backgroundColor: `${css.palette.gurkha}22`
		},
		derived: {
			flex: '1 1 0',
			minWidth: 0,
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
			gap: '1mm',
			fontSize: '4.8mm',
			lineHeight: 1
		},
		production: {
			fontSize: '6mm'
		}
	});

	const styles = getStyles();
</script>

<script lang="ts">
	import { getCrisisTokenIcon } from '#lib/cardattributes';
	import { getLocale } from '#lib/context/locale';
	import { translate } from '#lib/i18n/localized';
	import { getCrisisToken } from '#lib/models/crisis-tokens';
	import { getKeywordLabel } from '#lib/models/keywords';
	import type { KingdomStatType } from '#lib/models/kingdomstats';
	import { getOfficeName, getResponsibleOffice } from '#lib/models/offices';
	import { productionAmount } from '#lib/models/production';
	import type { ResourceType } from '#lib/models/resources';
	import DangerDisplay from './DangerDisplay.svelte';
	import InlineSvg from './InlineSvg.svelte';
	import KingdomStatLabel from './KingdomStatLabel.svelte';
	import ResourceDisplay from './ResourceDisplay.svelte';
	import { standardAttributes, type StandardAttributeProps } from './utils';

	interface Props extends StandardAttributeProps {
		/** Number of kingdom members this sheet is laid out for. */
		players: number;
	}

	interface StatProduction {
		resource: ResourceType;
		/** The stat value driving the production of this resource, derived from the column value. */
		statValue: (value: number) => number;
	}

	interface StatColumn {
		stat: KingdomStatType;
		productions: Array<StatProduction>;
		retribution: boolean;
	}

	const { players, ...attributes }: Props = $props();
	const locale = $derived(getLocale());
	const retributionLabel = $derived(translate({ ca: 'Retribució', en: 'Retribution' }, locale));
	const frictionLabel = $derived(translate({ ca: 'Fricció', en: 'Friction' }, locale));
	const celebrationLabel = $derived(getKeywordLabel('celebration', locale) ?? '');
	const insurrectionLabel = $derived(getKeywordLabel('insurrection', locale) ?? '');

	const identity = (value: number): number => value;

	const stats: Array<StatColumn> = [
		{
			stat: 'stability',
			productions: [
				{ resource: 'power', statValue: identity },
				{ resource: 'intrigue', statValue: (value) => 6 - value }
			],
			retribution: false
		},
		{
			stat: 'wealth',
			productions: [{ resource: 'gold', statValue: identity }],
			retribution: false
		},
		{
			stat: 'might',
			productions: [{ resource: 'strength', statValue: identity }],
			retribution: false
		},
		{
			stat: 'grace',
			productions: [{ resource: 'faith', statValue: identity }],
			retribution: true
		}
	];

	/** Stat values from highest to lowest, as they are laid out top to bottom. */
	const values = [5, 4, 3, 2, 1] as const;

	/** Friction arrows from top to bottom, each with its friction cost. */
	const frictionArrows = [
		{ key: 'plus3', cost: 3 },
		{ key: 'plus2', cost: 2 },
		{ key: 'plus1', cost: 1 },
		{ key: 'minus1', cost: 1 },
		{ key: 'minus2', cost: 2 },
		{ key: 'minus3', cost: 3 }
	] as const;

	const retributionIcon = getCrisisTokenIcon(getCrisisToken('retribution'));

	function responsibleOffices(column: StatColumn): string {
		return column.productions
			.map(({ resource }) => getOfficeName(getResponsibleOffice(resource), locale))
			.join(' · ');
	}

	function retributionDanger(value: number): number {
		switch (value) {
			case 1:
				return 3;
			case 2:
				return 2;
			case 3:
				return 1;
			case 4:
				return 0;
			case 5:
				return -1;
			default:
				throw new Error('Invalid stat value');
		}
	}
</script>

<section {...standardAttributes(attributes, styles.sheet)}>
	<div class={styles.headerRow}>
		<div class={styles.columnHeader} data-column="value">
			<InlineSvg style="--svg-height: 4.5mm" src="keywords/kingdom-members.svg" />
			{players}
		</div>
		{#each stats as column (column.stat)}
			<div class={styles.columnHeader} data-column="stat">
				<KingdomStatLabel class={styles.statHeaderLabel} stat={column.stat} />
				<span class={styles.responsibleOffices}>{responsibleOffices(column)}</span>
			</div>
		{/each}
	</div>

	<div class={styles.row} data-row="celebration">
		<div class={styles.cell} data-column="value"></div>
		<div class={styles.boundaryLabel}>{celebrationLabel}</div>
	</div>

	{#each values as value (value)}
		<div class={styles.row}>
			<div class={styles.cell} data-column="value">
				<span class={styles.valueNumber}>{value}</span>
			</div>
			{#each stats as column (column.stat)}
				<div class={styles.cell} data-column="stat">
					<div class={styles.slot}></div>
					{#each column.productions as production (production.resource)}
						<div class={styles.derived}>
							<ResourceDisplay
								class={styles.production}
								resource={production.resource}
								amount={productionAmount(players, production.statValue(value))}
							/>
						</div>
					{/each}
					{#if column.retribution}
						<div class={styles.derived}>
							<InlineSvg
								style="--svg-height: 6.3mm"
								src={retributionIcon}
								role="img"
								aria-label={retributionLabel}
							/>
							<DangerDisplay danger={retributionDanger(value)} />
						</div>
					{/if}
				</div>
			{/each}
		</div>
	{/each}

	<div class={styles.row} data-row="insurrection">
		<div class={styles.cell} data-column="value"></div>
		<div class={styles.boundaryLabel}>{insurrectionLabel}</div>
	</div>

	{#each frictionArrows as arrow (arrow.key)}
		<div class={styles.frictionArrow} data-friction={arrow.key}>
			<InlineSvg
				src={`sheets/friction-${arrow.key}.svg`}
				style={`--svg-width: ${frictionArrowWidth}; --svg-height: ${frictionArrowHeight}mm`}
				role="img"
				aria-label={`${frictionLabel}: ${arrow.cost}`}
			/>
		</div>
	{/each}
</section>
