<script lang="ts" module>
	import * as css from '#lib/styles';

	const getStyles = css.declare({
		independentStep: {
			...css.column('sm'),
			minWidth: 0
		},
		header: {
			...css.row('sm'),
			minWidth: 0
		},
		icon: {
			height: '1.3em',
			width: 'auto',
			flexShrink: 0,
			color: css.palette.sandal
		},
		title: {
			fontFamily: css.fonts.heading,
			fontWeight: 900,
			fontSize: '1.2em',
			color: css.palette.wood,
			minWidth: 0,
			overflow: 'hidden',
			textOverflow: 'ellipsis',
			whiteSpace: 'nowrap'
		},
		hint: {
			margin: 0,
			fontSize: '0.85em',
			fontStyle: 'italic',
			color: css.text.subtleColor
		},
		rows: {
			...css.column('sm'),
			margin: 0,
			padding: 0,
			listStyle: 'none'
		},
		row: {
			...css.column('xs')
		},
		playerLine: {
			...css.row('sm'),
			alignItems: 'center',
			flexWrap: 'wrap'
		},
		progress: {
			fontFamily: css.fonts.number,
			fontWeight: 900,
			color: css.text.subtleColor
		},
		choices: {
			...css.row('xs'),
			flexWrap: 'wrap'
		},
		choice: {
			...css.row('xs'),
			alignItems: 'center',
			padding: css.spacing.sm,
			border: css.forms.controlBorder,
			borderRadius: css.spacing.sm,
			backgroundColor: css.palette.carrara,
			color: css.palette.wood,
			fontFamily: css.fonts.text,
			fontSize: '0.85em'
		},
		choiceSelected: {
			backgroundColor: css.palette.willow,
			borderColor: css.palette.grass,
			color: css.palette.green
		},
		choiceIcon: {
			height: '1em',
			width: 'auto',
			flexShrink: 0
		},
		choiceTitle: {
			flex: 1,
			minWidth: 0
		},
		actions: {
			...css.row('sm'),
			justifyContent: 'flex-end'
		}
	});

	const styles = getStyles();
</script>

<script lang="ts">
	import { cx } from '@emotion/css';
	import Button from '#lib/components/Button.svelte';
	import InlineSvg from '#lib/components/InlineSvg.svelte';
	import Text from '#lib/components/Text.svelte';
	import { getLocale } from '#lib/context/locale';
	import { translate } from '#lib/i18n/localized';
	import { getResource } from '#lib/models/resources';
	import Counter from './Counter.svelte';
	import {
		independentProductionResourceCount,
		independentProductionResourceTypes,
		type ProductionResourceType
	} from './production';
	import PlayerChip from './PlayerChip.svelte';
	import { useTurnResolution } from './resolution.svelte';
	import type { SimulatorState } from './simulatorstate.svelte';
	import type { PlayerState } from './types';

	interface Props {
		simulator: SimulatorState;
	}

	const { simulator }: Props = $props();

	const locale = $derived(getLocale());
	const t = (ca: string, en: string) => translate({ ca, en }, locale);

	const resolution = useTurnResolution();

	const players = $derived.by(() => {
		const order: Record<string, number> = {};
		simulator.turnOrder.forEach((id, index) => {
			order[id] = index;
		});
		return simulator
			.independentPlayers()
			.sort(
				(a, b) =>
					(order[a.id] ?? Number.MAX_SAFE_INTEGER) - (order[b.id] ?? Number.MAX_SAFE_INTEGER)
			);
	});

	const chosen = $derived.by(() => {
		const result: Record<string, Array<ProductionResourceType>> = {};
		for (const player of players) {
			result[player.id] = [...(simulator.production.independent[player.id] ?? [])];
		}
		return result;
	});

	const independentApplied = $derived(simulator.production.independentApplied);
	const canApply = $derived(
		!independentApplied &&
			players.length > 0 &&
			players.every(
				(player) => (chosen[player.id]?.length ?? 0) === independentProductionResourceCount
			)
	);

	function countFor(player: PlayerState, resource: ProductionResourceType): number {
		return chosen[player.id]?.filter((candidate) => candidate === resource).length ?? 0;
	}

	function maxFor(player: PlayerState, resource: ProductionResourceType): number {
		const total = chosen[player.id]?.length ?? 0;
		return independentProductionResourceCount - (total - countFor(player, resource));
	}

	function setCount(player: PlayerState, resource: ProductionResourceType, count: number) {
		simulator.setIndependentProduction(player.id, resource, count);
	}

	function distributeAndNext() {
		if (simulator.applyIndependentProduction()) {
			resolution.next();
		}
	}

	function getResourceTitle(resource: ProductionResourceType): string {
		return getResource(resource, locale).title;
	}
</script>

<div class={styles.independentStep}>
	<div class={styles.header}>
		<InlineSvg class={styles.icon} src="keywords/player.svg" aria-hidden="true" />
		<span class={styles.title}>
			<Text ca="Producció dels jugadors sense regne" en="Production of kingdomless players" />
		</span>
	</div>

	<p class={styles.hint}>
		<Text
			ca="Cada jugador rep tres recursos, que pot combinar lliurement entre els tipus disponibles."
			en="Each player receives three resources, freely combined across the available types."
		/>
	</p>

	<ol class={styles.rows}>
		{#each players as player (player.id)}
			<li class={styles.row}>
				<div class={styles.playerLine}>
					<PlayerChip {simulator} {player} draggable={false} large />
					<span class={styles.progress}>
						({chosen[player.id]?.length ?? 0} / {independentProductionResourceCount})
					</span>
				</div>
				<div class={styles.choices}>
					{#each independentProductionResourceTypes as resource (resource)}
						<div class={cx(styles.choice, countFor(player, resource) > 0 && styles.choiceSelected)}>
							<InlineSvg
								class={styles.choiceIcon}
								src="resources/{resource}.svg"
								aria-hidden="true"
							/>
							<span class={styles.choiceTitle}>{getResourceTitle(resource)}</span>
							<Counter
								compact
								value={countFor(player, resource)}
								min={0}
								max={maxFor(player, resource)}
								label={t(
									`${getResourceTitle(resource)} de ${player.name}`,
									`${getResourceTitle(resource)} of ${player.name}`
								)}
								onchange={(value) => setCount(player, resource, value)}
							/>
						</div>
					{/each}
				</div>
			</li>
		{/each}
	</ol>

	<div class={styles.actions}>
		<Button disabled={!canApply} onclick={distributeAndNext}>
			<Text ca="Repartir" en="Distribute" />
		</Button>
	</div>
</div>
