<script lang="ts" module>
	import * as css from '#lib/styles';

	const getStyles = css.declare({
		browser: {
			...css.column('md')
		},
		results: {
			...css.column('sm'),
			flex: '1 1 auto',
			minWidth: 0,
			transition: 'opacity 0.2s ease-in'
		},
		resultsHidden: {
			opacity: 0
		},
		noResultsNotice: {}
	});

	const styles = getStyles();
</script>

<script lang="ts">
	import { cx } from '@emotion/css';
	import { standardAttributes, type StandardAttributeProps } from './utils';
	import type { Card } from '#lib/models/cards';
	import { getLocale } from '#lib/context/locale';
	import { getBrowserCardSearchState } from '#lib/browsercardsearchstate.svelte';
	import Text from './Text.svelte';
	import CardGrid from './CardGrid.svelte';
	import CardSearchControls from './CardSearchControls.svelte';

	interface Props extends StandardAttributeProps {
		cards: Array<Card>;
	}

	const { cards, ...attributes }: Props = $props();
	const locale = $derived(getLocale());

	const searchState = getBrowserCardSearchState(
		() => cards,
		() => locale
	);
</script>

<div {...standardAttributes(attributes, styles.browser)}>
	<CardSearchControls {searchState} />

	<section class={cx(styles.results, !searchState.ready && styles.resultsHidden)}>
		{#if searchState.filteredCards.length}
			<CardGrid cards={searchState.filteredCards} />
		{:else}
			<p class={styles.noResultsNotice}>
				<Text
					ca="No s'ha trobat cap carta que coincideixi amb els filtres indicats."
					en="No card matches the selected filters."
				/>
			</p>
		{/if}
	</section>
</div>
