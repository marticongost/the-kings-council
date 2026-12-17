<script lang="ts" module>
	import {
		crisisBagForCrisis,
		getCrisisTokens,
		maxCrises,
		perCrisisBagChanges,
		type CrisisToken
	} from '#lib/models/crisis-tokens';
	import * as css from '#lib/styles';

	const crises = Array.from({ length: maxCrises }, (_, index) => index + 1);
	const tokens = getCrisisTokens();
	const bags = new Map(crises.map((crisis) => [crisis, crisisBagForCrisis(crisis)] as const));

	const getStyles = css.declare({
		// Fixed layout, so every crisis column gets the same width.
		dangerBagComposition: {
			tableLayout: 'fixed'
		},
		tokenColumn: {
			width: '9em'
		},
		crisis: {
			textAlign: 'center',
			fontFamily: css.fonts.number
		},
		token: {
			textAlign: 'left',
			whiteSpace: 'nowrap'
		},
		cell: {
			position: 'relative',
			textAlign: 'center',
			whiteSpace: 'nowrap'
		},
		amount: {
			fontFamily: css.fonts.number,
			fontWeight: 900
		},
		// Hangs beside the centred amount, so the amount stays centred with or without a delta.
		delta: {
			position: 'absolute',
			left: '50%',
			top: '0.4em',
			marginLeft: '0.45em',
			fontSize: '0.7em',
			fontWeight: 400
		},
		deltaGain: {
			color: css.palette.green
		},
		deltaLoss: {
			color: css.palette.red
		}
	});

	const styles = getStyles();

	/** How many tokens of a kind a crisis adds to the bag, or takes from it. */
	function deltaOf(token: CrisisToken, crisis: number): number {
		const changes = perCrisisBagChanges[crisis];
		if (!changes) return 0;
		return changes.additions.get(token) - changes.removals.get(token);
	}
</script>

<script lang="ts">
	import { cx } from '@emotion/css';
	import CrisisTokenLabel from './CrisisTokenLabel.svelte';
	import Text from './Text.svelte';
	import Table, { type Props as TableProps } from './Table.svelte';
	import { standardAttributes } from './utils';

	export type Props = Omit<TableProps, 'children'>;

	const { ...attributes }: Props = $props();
</script>

<Table {...standardAttributes(attributes, styles.dangerBagComposition)}>
	<colgroup>
		<col class={styles.tokenColumn} />
		{#each crises as crisis (crisis)}
			<col />
		{/each}
	</colgroup>
	<thead>
		<tr>
			<th rowspan="2"><Text ca="Fitxa" en="Token" /></th>
			<th colspan={crises.length}><Text ca="Crisi" en="Crisis" /></th>
		</tr>
		<tr>
			{#each crises as crisis (crisis)}
				<th class={styles.crisis}>{crisis}</th>
			{/each}
		</tr>
	</thead>
	<tbody>
		{#each tokens as token (token.id)}
			<tr>
				<th class={styles.token}>
					<CrisisTokenLabel {token} />
				</th>
				{#each crises as crisis (crisis)}
					{@const delta = deltaOf(token, crisis)}
					<td class={styles.cell}>
						<span class={styles.amount}>{bags.get(crisis)?.[token.id] ?? 0}</span>
						{#if delta !== 0}
							<sup class={cx(styles.delta, delta > 0 ? styles.deltaGain : styles.deltaLoss)}>
								{delta > 0 ? '+' : ''}{delta}
							</sup>
						{/if}
					</td>
				{/each}
			</tr>
		{/each}
	</tbody>
</Table>
