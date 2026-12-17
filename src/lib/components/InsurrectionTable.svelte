<script lang="ts" module>
	import { parse } from '#lib/models/effects';
	import type { LocalizedText } from '#lib/i18n/localized';
	import * as css from '#lib/styles';

	const getStyles = css.declare({
		insurrectionTable: {},
		center: {
			textAlign: 'center'
		}
	});

	const styles = getStyles();

	const dice = 2;

	/** Number of kingdom stats that can be at their minimum value. */
	const disarrayLevels = [1, 2, 3, 4];

	interface Outcome {
		successes: number;
		label: LocalizedText;
	}

	const outcomes: Outcome[] = [
		{
			successes: 2,
			label: {
				ca: 'La insurrecció fracassa, sense més efectes',
				en: 'The insurrection fails, with no further effects'
			}
		},
		{
			successes: 1,
			label: { ca: 'El {king} és {exiled}', en: 'The {king} is {exiled}' }
		},
		{
			successes: 0,
			label: { ca: 'El {king} és {executed}', en: 'The {king} is {executed}' }
		}
	];

	/**
	 * Chance of rolling exactly `successes` successes with `dice` dice, where a die succeeds
	 * when its result is above `target` (the number of kingdom stats at value 1).
	 */
	function probability(target: number, successes: number): number {
		const success = (6 - target) / 6;
		const failure = 1 - success;
		const none = failure ** dice;
		const once = dice * success * failure ** (dice - 1);

		if (successes === 0) {
			return none;
		}
		if (successes === 1) {
			return once;
		}
		return 1 - none - once;
	}

	const rows = outcomes.map((outcome) => ({
		...outcome,
		chances: disarrayLevels.map((level) => probability(level, outcome.successes))
	}));
</script>

<script lang="ts">
	import EffectsChunks from './EffectsChunks.svelte';
	import Text from './Text.svelte';
	import Table, { type Props as TableProps } from './Table.svelte';
	import { standardAttributes } from './utils';
	import { getLocale } from '#lib/context/locale';
	import { translate } from '#lib/i18n/localized';

	export type Props = Omit<TableProps, 'children'>;

	const { ...attributes }: Props = $props();
	const locale = $derived(getLocale());
	const percentFormat = $derived(new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }));

	function asPercent(value: number): string {
		return `${percentFormat.format(value * 100)}%`;
	}
</script>

<Table {...standardAttributes(attributes, styles.insurrectionTable)}>
	<thead>
		<tr>
			<th rowspan="2"><Text ca="Èxits" en="Successes" /></th>
			<th rowspan="2"><Text ca="Resultat" en="Result" /></th>
			<th colspan={disarrayLevels.length}>
				<Text ca="Probabilitat (indicadors amb valor 1)" en="Probability (stats at value 1)" />
			</th>
		</tr>
		<tr>
			{#each disarrayLevels as level (level)}
				<th class={styles.center}>{level}</th>
			{/each}
		</tr>
	</thead>
	<tbody>
		{#each rows as row (row.successes)}
			<tr>
				<th class={styles.center}>{row.successes}</th>
				<td><EffectsChunks chunks={parse(translate(row.label, locale))} /></td>
				{#each row.chances as chance, index (index)}
					<td class={styles.center}>{asPercent(chance)}</td>
				{/each}
			</tr>
		{/each}
	</tbody>
</Table>
