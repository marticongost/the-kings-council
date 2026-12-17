<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { localeFromPathname, localizedPath } from '#lib/i18n/paths';
	import {
		browserLanguages,
		detectPreferredLocale,
		readStoredLocale
	} from '#lib/i18n/preferred-locale';

	interface Props {
		/** Unprefixed path to redirect to; defaults to the current pathname. */
		targetPath?: string;
	}

	const { targetPath }: Props = $props();

	onMount(() => {
		const pathname = targetPath ?? page.url.pathname;
		if (localeFromPathname(pathname)) return;

		const locale = detectPreferredLocale({
			storedLocale: readStoredLocale(),
			acceptedLanguages: browserLanguages()
		});
		const path = pathname === '/' || pathname === '' ? '/rules' : pathname;
		const target = `${localizedPath(locale, path)}${page.url.search}${page.url.hash}`;
		window.location.replace(target);
	});
</script>

<svelte:head>
	<meta name="robots" content="noindex" />
</svelte:head>

<noscript>
	<p>
		<a href="/en/rules">Continue to The King's Council (English)</a>
	</p>
</noscript>
