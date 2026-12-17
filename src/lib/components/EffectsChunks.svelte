<script lang="ts" module>
	import * as css from '#lib/styles';

	const getStyles = css.declare({
		invalid: {
			backgroundColor: css.text.negativeColor,
			color: css.palette.white
		},
		text: {},
		keyword: {
			color: css.text.highlightColor
		},
		keywordIcon: {}
	});

	const styles = getStyles();
</script>

<script lang="ts">
	import { getLocale } from '#lib/context/locale';
	import type { Chunk } from '#lib/models/effects';
	import { getCrisisToken } from '#lib/models/crisis-tokens';
	import { getKeywordLabel } from '#lib/models/keywords';
	import CapabilityInput from './CapabilityInput.svelte';
	import CrisisTokenLabel from './CrisisTokenLabel.svelte';
	import DangerDisplay from './DangerDisplay.svelte';
	import DangerLabel from './DangerLabel.svelte';
	import InlineSvg from './InlineSvg.svelte';
	import KingdomStatDisplay from './KingdomStatDisplay.svelte';
	import ResourceDisplay from './ResourceDisplay.svelte';
	import ResourceLabel from './ResourceLabel.svelte';
	import KingdomStatLabel from './KingdomStatLabel.svelte';

	interface Props {
		chunks: Array<Chunk>;
		/** Renders the `{input …}` and `{perm-input …}` chunks as form controls. */
		editable?: boolean;
		/** Prefix identifying the input chunks in the state provided by `provideCapabilityInputs`. */
		inputKey?: string;
	}

	const { chunks, editable = false, inputKey }: Props = $props();
	const locale = $derived(getLocale());

	function exhaustiveCheck(value: never): never {
		throw new Error(`Missing branches (${value})`);
	}
</script>

{#each chunks as chunk, index (index)}
	{#if chunk.type === 'invalid'}
		<code class={styles.invalid}>
			{chunk.message}
		</code>
	{:else if chunk.type === 'text'}
		<span class={styles.text}>{chunk.text}</span>
	{:else if chunk.type === 'keyword'}
		{@const label = getKeywordLabel(chunk.keyword, locale)}
		{#if label === undefined}
			<InlineSvg class={styles.keywordIcon} src="keywords/{chunk.keyword}.svg" />
		{:else}
			<strong class={styles.keyword}>{label}</strong>
		{/if}
	{:else if chunk.type === 'danger'}
		<DangerDisplay danger={chunk.count} />
	{:else if chunk.type === 'danger-label'}
		<DangerLabel />
	{:else if chunk.type === 'crisis-token-label'}
		<CrisisTokenLabel token={getCrisisToken(chunk.token)} />
	{:else if chunk.type === 'resource'}
		<ResourceDisplay resource={chunk.resource} amount={chunk.amount} />
	{:else if chunk.type === 'resource-label'}
		<ResourceLabel resource={chunk.resource} />
	{:else if chunk.type === 'kingdom-stat'}
		<KingdomStatDisplay stat={chunk.stat} amount={chunk.amount} />
	{:else if chunk.type === 'kingdom-stat-label'}
		<KingdomStatLabel stat={chunk.stat} />
	{:else if chunk.type === 'input'}
		<CapabilityInput
			format={chunk.format}
			counts={chunk.counts}
			permanent={chunk.permanent}
			{editable}
			inputKey={inputKey === undefined ? undefined : `${inputKey}:${index}`}
		/>
	{:else}
		{exhaustiveCheck(chunk)}
	{/if}
{/each}
