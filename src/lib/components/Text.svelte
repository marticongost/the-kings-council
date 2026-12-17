<!--
@component
Renders localised text with optional `%(name)` placeholder interpolation.

Pass primitives as props, or pass Svelte snippets for rich content. Placeholder names match a
prop or snippet name. The active locale comes from the locale context and is reactive.

@example Simple text
<Text ca="Hola món" en="Hello world" />

@example Value interpolation
<Text ca="La resposta és %(answer)" en="The answer is %(answer)" answer={42} />

@example Snippet interpolation
<Text ca="Hola %(user)" en="Hello %(user)">
	{#snippet user()}
		<strong>{userName}</strong>
	{/snippet}
</Text>
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import { getLocale } from '#lib/context/locale';
	import { parseTemplate } from '#lib/i18n/template';

	interface Props {
		/** Catalan text, may contain `%(name)` placeholders. */
		ca?: string;
		/** English text, may contain `%(name)` placeholders. */
		en?: string;
		/** Additional props are used as placeholder values (primitives or snippets). */
		[key: string]: unknown;
	}

	const { ca = '', en = '', ...values }: Props = $props();

	const locale = $derived(getLocale());
	const text = $derived(locale === 'ca' ? ca || en : en || ca);
	const segments = $derived(parseTemplate(text));
</script>

{#each segments as segment, i (i)}<!--
	-->{#if segment.type === 'text'}<!--
		-->{segment.value}<!--
	-->{:else if typeof values[segment.name] === 'function'}<!--
		-->{@render (
			values[segment.name] as Snippet<[]>
		)()}<!--
	-->{:else if segment.name in values}<!--
		-->{values[
			segment.name
		]}<!--
	-->{:else}<!--
		-->{(() => {
			throw new Error(`Missing value for placeholder: %(${segment.name})`);
		})()}<!--
	-->{/if}<!--
-->{/each}
