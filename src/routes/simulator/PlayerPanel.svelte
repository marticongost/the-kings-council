<script lang="ts" module>
	import * as css from '#lib/styles';

	const getStyles = css.declare({
		headerControls: {
			marginLeft: 'auto',
			...css.row('md'),
			flexWrap: 'wrap'
		},
		indicators: {
			...css.row('sm'),
			flexWrap: 'wrap'
		},
		indicator: {
			...css.row('xs')
		},
		indicatorIcon: {
			height: '1.2em',
			width: 'auto',
			color: css.palette.dawn,
			flexShrink: 0
		},
		indicatorValue: {
			color: css.palette.wood,
			fontSize: '1.1em',
			fontWeight: 900,
			fontFamily: css.fonts.number,
			position: 'relative',
			top: '-0.1em'
		},
		overLimit: {
			color: css.palette.red
		},
		buttons: {
			...css.row('xs')
		},
		resources: {
			...css.grid('xs'),
			justifyContent: 'space-between',
			minWidth: 0
		},
		resourceIcon: {
			height: '1.3em',
			width: 'auto',
			color: css.palette.dawn,
			flexShrink: 0
		},
		empty: {
			margin: 0,
			fontSize: '0.85em',
			fontStyle: 'italic',
			color: css.text.subtleColor
		},
		body: {
			...css.column('md')
		},
		selected: {
			outline: `2px solid ${css.palette.cedar}88`,
			outlineOffset: '-2px'
		}
	});

	const styles = getStyles();
</script>

<script lang="ts">
	import IconButton from '#lib/components/IconButton.svelte';
	import InlineSvg from '#lib/components/InlineSvg.svelte';
	import Panel from '#lib/components/Panel.svelte';
	import { cx } from '@emotion/css';
	import { hiddenAssetLimit, visibleAssetLimit } from '#lib/models/assetcaps';
	import type { Card } from '#lib/models/cards';
	import { getResource } from '#lib/models/resources';
	import Counter from './Counter.svelte';
	import CardList from './CardList.svelte';
	import { cardDropHandlers } from './cardDrop';
	import { officeDropHandlers } from './officeDrop';
	import { usePlans } from './plans.svelte';
	import PlayerChip from './PlayerChip.svelte';
	import { useSelection } from './selection.svelte';
	import type { SimulatorState } from './simulatorstate.svelte';
	import { playerResourceTypes, type PlayerState, type Zone } from './types';

	interface Props {
		simulator: SimulatorState;
		player: PlayerState;
	}

	const { simulator, player }: Props = $props();

	const selection = useSelection();
	const plans = usePlans();
	const selected = $derived(selection.players.has(player.id));

	const contributionTotal = $derived(
		playerResourceTypes.reduce((sum, resource) => sum + (player.contribution[resource] ?? 0), 0)
	);
	const assets = $derived(simulator.assetSlotsOf(player));
	const overflow = $derived(simulator.assetsOverLimitOf(player));

	function onclick(event: MouseEvent) {
		event.stopPropagation();
		if (
			event.target instanceof Element &&
			event.target.closest('button, a, input, select, textarea')
		) {
			return;
		}
		selection.select('player', player.id, event.ctrlKey || event.metaKey);
	}

	let officeOver = $state(false);
	let handOver = $state(false);
	const isOver = $derived(officeOver || handOver);

	const handZone = $derived<Zone>({ kind: 'hand', playerId: player.id });
	const officeZone = $derived<Zone>({ kind: 'player-offices', playerId: player.id });
	const cards = $derived([...player.offices, ...player.hand]);

	function zoneOf(card: Card): Zone {
		return card.type === 'office' ? officeZone : handZone;
	}

	const officeDrop = officeDropHandlers({
		simulator: () => simulator,
		zone: () => ({ kind: 'player-offices', playerId: player.id }),
		onOverChange: (value) => (officeOver = value)
	});

	const handDrop = cardDropHandlers({
		simulator: () => simulator,
		zone: () => ({ kind: 'hand', playerId: player.id }),
		onOverChange: (value) => (handOver = value)
	});

	function ondragover(event: DragEvent) {
		officeDrop.ondragover(event);
		handDrop.ondragover(event);
	}

	function ondragleave(event: DragEvent) {
		officeDrop.ondragleave(event);
		handDrop.ondragleave(event);
	}

	function ondrop(event: DragEvent) {
		officeDrop.ondrop(event);
		handDrop.ondrop(event);
	}
</script>

<Panel
	title={player.name}
	{isOver}
	{ondragover}
	{ondragleave}
	{ondrop}
	class={selected ? styles.selected : undefined}
	data-simulator-player={player.id}
	aria-current={selected ? 'true' : undefined}
	tabindex="-1"
	{onclick}
	compact
>
	{#snippet titleContent()}
		<PlayerChip {simulator} {player} />
	{/snippet}

	{#snippet header()}
		<div class={styles.headerControls}>
			<div class={styles.indicators}>
				<span
					class={styles.indicator}
					title={`Vigilància: ${player.vigilance}`}
					aria-label={`Vigilància: ${player.vigilance}`}
				>
					<InlineSvg class={styles.indicatorIcon} src="keywords/vigilance.svg" />
					<span class={styles.indicatorValue}>{player.vigilance}</span>
				</span>
				<span
					class={styles.indicator}
					title={`Contribució a la crisi: ${contributionTotal}`}
					aria-label={`Contribució a la crisi: ${contributionTotal}`}
				>
					<InlineSvg class={styles.indicatorIcon} src="ui/crisis-defense.svg" />
					<span class={styles.indicatorValue}>{contributionTotal}</span>
				</span>
				<span
					class={styles.indicator}
					title={`Actius visibles: ${assets.visible}/${visibleAssetLimit}`}
					aria-label={`Actius visibles: ${assets.visible}/${visibleAssetLimit}`}
				>
					<InlineSvg class={styles.indicatorIcon} src="keywords/visible.svg" />
					<span class={cx(styles.indicatorValue, overflow.visible > 0 && styles.overLimit)}>
						{assets.visible}/{visibleAssetLimit}
					</span>
				</span>
				<span
					class={styles.indicator}
					title={`Actius ocults: ${assets.hidden}/${hiddenAssetLimit}`}
					aria-label={`Actius ocults: ${assets.hidden}/${hiddenAssetLimit}`}
				>
					<InlineSvg class={styles.indicatorIcon} src="keywords/hidden.svg" />
					<span class={cx(styles.indicatorValue, overflow.hidden > 0 && styles.overLimit)}>
						{assets.hidden}/{hiddenAssetLimit}
					</span>
				</span>
			</div>
			<div class={styles.buttons}>
				<IconButton
					src="ui/plan.svg"
					label={`Planifica el torn de ${player.name}`}
					onclick={() => plans.toggle(player.id)}
				/>
				<IconButton
					src="ui/delete.svg"
					label={`Elimina ${player.name}`}
					onclick={() => simulator.removePlayer(player.id)}
				/>
			</div>
		</div>
	{/snippet}

	<div class={styles.body}>
		<div class={styles.resources}>
			{#each playerResourceTypes as resource (resource)}
				<Counter
					compact
					value={player.resources[resource]}
					superscript={player.plannedSpend[resource] ?? 0}
					superscriptLabel="Despesa prevista"
					label={getResource(resource).title}
					min={0}
					onchange={(value) => simulator.setResource(player.id, resource, value)}
				>
					{#snippet icon()}
						<InlineSvg class={styles.resourceIcon} src={`resources/${resource}.svg`} />
					{/snippet}
				</Counter>
			{/each}
		</div>

		<CardList {simulator} {cards} zone={zoneOf} columns={3} />
		{#if cards.length === 0}
			<p class={styles.empty}>Sense cartes</p>
		{/if}
	</div></Panel
>
