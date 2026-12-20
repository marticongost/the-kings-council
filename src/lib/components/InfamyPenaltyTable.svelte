<script lang="ts" module>
	import type { LocalizedText } from '#lib/i18n/localized';
	import { parse } from '#lib/models/effects';
	import * as css from '#lib/styles';

	const getStyles = css.declare({
		infamyPenaltyTable: {
			tableLayout: 'fixed'
		},
		cell: {},
		content: {
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
			gap: css.spacing.sm
		},
		position: {
			fontWeight: 'bold',
			color: css.text.headingColor
		},
		requirement: {
			display: 'flex',
			alignItems: 'center',
			gap: css.spacing.xs,
			color: css.text.subtleColor
		},
		penalty: {
			display: 'flex',
			alignItems: 'center'
		}
	});

	const styles = getStyles();

	const playersIcon = parse('{players}');

	interface Cell {
		position: LocalizedText;
		penalty: LocalizedText;
		minPlayers?: number;
	}

	const cells: Cell[] = [
		{
			position: { ca: '1a posició', en: '1st position' },
			penalty: { ca: '{prestige -3}', en: '{prestige -3}' }
		},
		{
			position: { ca: '2a posició', en: '2nd position' },
			minPlayers: 8,
			penalty: { ca: '{prestige -2}', en: '{prestige -2}' }
		},
		{
			position: { ca: '3a posició', en: '3rd position' },
			minPlayers: 12,
			penalty: { ca: '{prestige -1}', en: '{prestige -1}' }
		}
	];
</script>

<script lang="ts">
	import { getLocale } from '#lib/context/locale';
	import { translate } from '#lib/i18n/localized';
	import EffectsChunks from './EffectsChunks.svelte';
	import Table, { type Props as TableProps } from './Table.svelte';
	import { standardAttributes } from './utils';

	export type Props = Omit<TableProps, 'children'>;

	const { ...attributes }: Props = $props();
	const locale = $derived(getLocale());
</script>

<Table {...standardAttributes(attributes, styles.infamyPenaltyTable)}>
	<tbody>
		<tr>
			{#each cells as cell (cell.position.en)}
				<td class={styles.cell}>
					<div class={styles.content}>
						<span class={styles.position}>{translate(cell.position, locale)}:</span>
						<span class={styles.penalty}>
							<EffectsChunks chunks={parse(translate(cell.penalty, locale))} />
						</span>
						{#if cell.minPlayers !== undefined}
							<span class={styles.requirement}>
								<EffectsChunks chunks={playersIcon} />
								<span>{cell.minPlayers}+</span>
							</span>
						{/if}
					</div>
				</td>
			{/each}
		</tr>
	</tbody>
</Table>
