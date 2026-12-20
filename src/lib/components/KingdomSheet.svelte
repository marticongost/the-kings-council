<script lang="ts" module>
	import * as css from '#lib/styles';

	const sheetWidth = '210mm';
	const sheetHeight = '148.5mm';

	const slotSize = '16mm';

	/** Width of the column holding the stat values, shared by the four stat groups. */
	const numbersWidth = '12mm';

	/** Height of every group's header, so that the value rows line up across the groups. */
	const headerHeight = '16mm';

	const cellGap = '1.5mm';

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
		columns: {
			flex: '1 1 0',
			minHeight: 0,
			display: 'flex'
		},
		numbersColumn: {
			flex: 'none',
			...css.column(),
			width: numbersWidth
		},
		column: {
			position: 'relative',
			flex: '1 1 0',
			minWidth: 0,
			display: 'flex',
			flexDirection: 'column',
			'&:not(:first-child)::before': {
				content: '""',
				position: 'absolute',
				top: 0,
				bottom: 0,
				left: '-0.2mm',
				borderLeft: `0.4mm dotted ${css.palette.gurkha}`
			}
		},
		columnHeader: {
			...css.column(),
			flex: 'none',
			height: headerHeight,
			alignItems: 'flex-start',
			justifyContent: 'center',
			padding: '0 2.5mm',
			borderBottom: `0.4mm dotted ${css.palette.gurkha}`,
			"&[data-column='value']": {
				...css.column(),
				alignItems: 'center',
				justifyContent: 'center',
				fontSize: '5mm',
				fontWeight: 900,
				lineHeight: 1,
				color: css.palette.gurkha
			},
			"&[data-column='stat']": {
				backgroundColor: css.palette.moonMist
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
		rows: {
			flex: '1 1 0',
			minHeight: 0,
			display: 'flex',
			flexDirection: 'column'
		},
		cell: {
			flex: '1 1 0',
			minHeight: 0,
			display: 'flex',
			gap: cellGap,
			padding: '0 2.5mm',
			alignItems: 'center',
			'&[data-column="value"]': {
				...css.column(),
				justifyContent: 'center',
				'&:nth-child(odd)': {
					backgroundColor: css.palette.ivory
				}
			},
			'&[data-column="stat"]:nth-child(odd)': {
				backgroundColor: css.palette.linen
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
		friction: {
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
			gap: '0.4mm',
			lineHeight: 1,
			color: css.palette.wood,
			'--svg-height': '3mm'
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
	import { kingdomStatFriction, type KingdomStatType } from '#lib/models/kingdomstats';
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
	<div class={styles.columns}>
		<div class={styles.numbersColumn}>
			<div class={styles.columnHeader} data-column="value">
				<InlineSvg style="--svg-height: 4.5mm" src="keywords/kingdom-members.svg" />
				{players}
			</div>
			<div class={styles.rows}>
				{#each values as value (value)}
					{@const friction = kingdomStatFriction(value)}
					<div class={styles.cell} data-column="value">
						<span class={styles.valueNumber}>{value}</span>
						{#if friction > 0}
							<span class={styles.friction} role="img" aria-label={`${frictionLabel}: ${friction}`}>
								{#each Array.from({ length: friction }) as _, index (index)}
									<InlineSvg src="keywords/kingdom-stat-friction.svg" aria-hidden="true" />
								{/each}
							</span>
						{/if}
					</div>
				{/each}
			</div>
		</div>

		{#each stats as column (column.stat)}
			<div class={styles.column}>
				<div class={styles.columnHeader} data-column="stat">
					<KingdomStatLabel class={styles.statHeaderLabel} stat={column.stat} />
					<span class={styles.responsibleOffices}>{responsibleOffices(column)}</span>
				</div>

				<div class={styles.rows}>
					{#each values as value (value)}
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
			</div>
		{/each}
	</div>
</section>
