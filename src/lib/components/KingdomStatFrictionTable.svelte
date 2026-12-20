<script lang="ts" module>
	import { kingdomStatFriction } from '#lib/models/kingdomstats';
	import * as css from '#lib/styles';

	const getStyles = css.declare({
		kingdomStatFrictionTable: {
			'th, td': {
				width: '50%',
				textAlign: 'center'
			}
		}
	});

	const styles = getStyles();

	const rows = [
		{ value: '> 5', friction: kingdomStatFriction(6) },
		...[5, 4, 3, 2, 1].map((value) => ({
			value: String(value),
			friction: kingdomStatFriction(value)
		})),
		{ value: '< 1', friction: kingdomStatFriction(0) }
	];
</script>

<script lang="ts">
	import Text from './Text.svelte';
	import Table, { type Props as TableProps } from './Table.svelte';
	import { standardAttributes } from './utils';

	export type Props = Omit<TableProps, 'children'>;

	const { ...attributes }: Props = $props();
</script>

<Table {...standardAttributes(attributes, styles.kingdomStatFrictionTable)}>
	<thead>
		<tr>
			<th><Text ca="Nou valor de l'indicador" en="New stat value" /></th>
			<th><Text ca="Fricció" en="Friction" /></th>
		</tr>
	</thead>
	<tbody>
		{#each rows as row (row.value)}
			<tr>
				<td>{row.value}</td>
				<td>{row.friction}</td>
			</tr>
		{/each}
	</tbody>
</Table>
