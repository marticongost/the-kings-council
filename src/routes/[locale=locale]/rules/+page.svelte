<script lang="typescript" module>
	import * as css from '#lib/styles';
	const getStyles = css.declare({
		rules: {
			margin: 'auto',
			...css.document.surface,
			width: '100%',
			...css.viewport.xs.exactly().then({
				padding: css.spacing.md
			}),
			...css.viewport.sm.exactly().then({
				padding: css.spacing.lg
			}),
			...css.viewport.sm.larger().then({
				padding: css.spacing.xl
			}),
			...css.viewport.xl.exactly().then({
				padding: css.spacing.xxl
			})
		},
		content: {
			textAlign: 'justify'
		}
	});

	const styles = getStyles();
</script>

<script lang="typescript">
	import Markdown from '#lib/components/Markdown.svelte';
	import Example from '#lib/components/Example.svelte';
	import rulesCa from './rules.md?raw';
	import rulesEn from './rules.en.md?raw';
	import { getLocale } from '#lib/context/locale';
	import Comment from '#lib/components/Comment.svelte';
	import KingdomProductionTable from '#lib/components/KingdomProductionTable.svelte';
	import InsurrectionTable from '#lib/components/InsurrectionTable.svelte';
	import KingdomStatFrictionTable from '#lib/components/KingdomStatFrictionTable.svelte';
	import InfamyPenaltyTable from '#lib/components/InfamyPenaltyTable.svelte';
	import DangerBagCompositionTable from '#lib/components/DangerBagCompositionTable.svelte';
	import ResourceKingdomStatTable from '#lib/components/ResourceKingdomStatTable.svelte';
	import ResourceResponsibleTable from '#lib/components/ResourceResponsibleTable.svelte';
	import IconLegendTable from '#lib/components/IconLegendTable.svelte';
	import Notice from '#lib/components/Notice.svelte';

	const locale = $derived(getLocale());
	const rules = $derived(locale === 'en' ? rulesEn : rulesCa);
</script>

<div class={styles.rules}>
	<Markdown class={styles.content} markdown={rules}>
		{#snippet example(markdown = '')}
			<Example {markdown} />
		{/snippet}
		{#snippet notice(markdown = '')}
			<Notice {markdown} />
		{/snippet}
		{#snippet comment(markdown = '')}
			<Comment {markdown} />
		{/snippet}
		{#snippet kingdomProductionTable()}
			<KingdomProductionTable />
		{/snippet}
		{#snippet insurrectionTable()}
			<InsurrectionTable />
		{/snippet}
		{#snippet kingdomStatFrictionTable()}
			<KingdomStatFrictionTable />
		{/snippet}
		{#snippet infamyPenaltyTable()}
			<InfamyPenaltyTable />
		{/snippet}
		{#snippet dangerBagComposition()}
			<DangerBagCompositionTable />
		{/snippet}
		{#snippet resourceKingdomStatTable()}
			<ResourceKingdomStatTable />
		{/snippet}
		{#snippet resourceResponsibleTable()}
			<ResourceResponsibleTable />
		{/snippet}
		{#snippet iconLegendTable()}
			<IconLegendTable />
		{/snippet}
	</Markdown>
</div>
