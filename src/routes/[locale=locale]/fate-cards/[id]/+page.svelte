<script lang="ts">
	import CardDetail from '#lib/components/CardDetail.svelte';
	import { sectionCard } from '#lib/cardroutes';
	import { getLocale } from '#lib/context/locale';
	import type { PageProps } from './$types';

	const { data }: PageProps = $props();
	const locale = $derived(getLocale());
	const card = $derived(sectionCard('fate-cards', data.id, locale));
</script>

{#if card}
	<CardDetail {card} />
{/if}
