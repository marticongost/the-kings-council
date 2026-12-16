<script lang="ts">
	import CardDetail from '#lib/components/CardDetail.svelte';
	import { sectionCard } from '#lib/cardroutes';
	import type { PageProps } from './$types';

	const { data }: PageProps = $props();
	const card = $derived(sectionCard('fate-cards', data.id));
</script>

{#if card}
	<CardDetail {card} />
{/if}
