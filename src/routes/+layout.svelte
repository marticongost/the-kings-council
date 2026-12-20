<script lang="ts" module>
	import * as css from '#lib/styles';
	import logoUrl from '#lib/assets/img/logo.png?url';

	const getStyles = css.declare({
		layout: {
			...css.column(),
			height: '100vh',
			overflow: 'hidden',
			'@media print': {
				// A viewport-sized, clipped box would cut the printed document at its first page.
				height: 'auto',
				overflow: 'visible'
			}
		},
		header: {
			position: 'relative',
			zIndex: 100,
			borderBottom: `2px solid currentColor`,
			backgroundColor: css.palette.linen,
			backgroundImage: `linear-gradient(to bottom, transparent, ${css.palette.moonMist})`,
			color: css.palette.sandal,
			flex: '0 0 auto',
			// Keep the header content centred within the same area as the scrolling content.
			...css.viewport.sm.orLarger().then({
				paddingRight: 'var(--scrollbar-width, 0px)'
			}),
			'@media print': {
				// The site header is not part of any printed page.
				display: 'none'
			}
		},
		headerContent: {
			...css.site.documentWidth,
			...css.row('md'),
			alignItems: 'stretch',
			...css.viewport.xs.exactly().then({
				...css.hpadding('md')
			})
		},
		headerContentLayout: {
			...css.viewport.md.orLarger().then({
				display: 'grid',
				gridTemplateColumns: 'auto auto minmax(0, 1fr)'
			}),
			...css.viewport.xl.orLarger().then({
				gridTemplateColumns: 'minmax(0, 1fr) auto minmax(0, 1fr)'
			})
		},
		logoWrapper: {
			paddingRight: css.spacing.lg,
			...css.vpadding('sm'),
			...css.viewport.sm.orSmaller().then({
				width: 'auto',
				flex: '1 1 auto',
				marginRight: 'auto'
			})
		},
		languageSwitcher: {
			...css.viewport.sm.orSmaller().hide(),
			...css.viewport.md.orLarger().then({
				justifySelf: 'end',
				alignSelf: 'center'
			})
		},
		logo: {
			height: '5em',
			width: 'auto'
		},
		main: {
			flex: '1 1 auto',
			overflow: 'auto',
			'@media print': {
				// Printing paginates the document itself, so the scroll container must not clip it.
				overflow: 'visible'
			}
		},
		mainContent: {
			...css.site.documentWidth,
			...css.viewport.xs.larger().then({
				marginTop: css.spacing.md
			}),
			'@media print': {
				// Printed pages, and printed sheets in particular, start at the top of the paper.
				marginTop: 0
			}
		},
		mainContentFullBleed: {
			...css.site.fluidWidth,
			'@media print': {
				// Printed sheets use the whole width of the paper.
				paddingLeft: 0,
				paddingRight: 0
			}
		},
		pageHeaderBar: {
			...css.site.documentWidth,
			'@media print': {
				display: 'none'
			}
		},
		pageHeader: {
			...css.column('xs'),
			paddingTop: css.spacing.md,
			paddingBottom: css.spacing.md,
			...css.viewport.xs.exactly().then({
				...css.hpadding('md')
			}),
			'@media print': {
				display: 'none'
			}
		},
		breadcrumbList: {
			...css.row('xs'),
			flexWrap: 'wrap',
			listStyleType: 'none',
			fontSize: '0.85em',
			color: css.palette.tobacco
		},
		breadcrumbItem: {
			...css.row('xs'),
			'&:not(:last-child):after': {
				content: '"›"',
				color: css.palette.gurkha
			}
		},
		breadcrumbLink: {
			color: 'inherit',
			'&:hover': {
				color: css.palette.buccaneer,
				textDecoration: 'underline'
			}
		},
		breadcrumbCurrent: {
			color: css.palette.wood,
			fontWeight: 600
		},
		pageTitle: {
			...css.document.titleTypography,
			color: css.palette.wood,
			marginBottom: css.spacing.md
		},
		backdrop: {
			display: 'none',
			...css.viewport.sm.orSmaller().then({
				display: 'block',
				position: 'fixed',
				top: 0,
				left: 0,
				right: 0,
				bottom: 0,
				backgroundColor: 'rgba(0, 0, 0, 0.4)',
				zIndex: 90
			})
		}
	});

	const styles = getStyles();
</script>

<script lang="ts">
	import favicon from '#lib/assets/favicon.png?url';
	import LanguageSwitcher from '#lib/components/LanguageSwitcher.svelte';
	import Navigation from '#lib/components/Navigation.svelte';
	import { setLocale } from '#lib/context/locale';
	import { fallbackLocale, locales } from '#lib/i18n/locales';
	import { translate } from '#lib/i18n/localized';
	import { localeFromPathname, switchLocalePath } from '#lib/i18n/paths';
	import { storeLocale } from '#lib/i18n/preferred-locale';
	import { getCurrentTrail, navigationEntries } from '#lib/navigation';
	import { globalStyles } from '#lib/styles';
	import { cx, injectGlobal } from '@emotion/css';
	import { page } from '$app/state';

	injectGlobal(globalStyles);

	let { children } = $props();

	const localeFromUrl = $derived(localeFromPathname(page.url.pathname));
	const locale = $derived(localeFromUrl ?? fallbackLocale);
	setLocale(() => locale);

	const t = (ca: string, en: string) => translate({ ca, en }, locale);
	const entries = $derived(Array.from(navigationEntries(locale)));
	const trail = $derived(getCurrentTrail(page.url.pathname, locale));
	const currentEntry = $derived(trail.at(-1));
	const pageTitle = $derived(page.data.title ?? currentEntry?.title);
	const siteName = $derived(t('El Consell del Rei', "The King's Council"));
	const documentTitle = $derived(pageTitle ? `${pageTitle} · ${siteName}` : siteName);
	const fullBleed = $derived(page.data.fullBleed === true);
	const hasLocale = $derived(localeFromUrl !== undefined);
	const alternateLinks = $derived(
		hasLocale
			? locales.map((alternate) => ({
					locale: alternate,
					href: switchLocalePath(page.url.pathname, alternate)
				}))
			: []
	);
	let unfolded = $state(false);

	let mainElement = $state<HTMLElement>();
	let contentElement = $state<HTMLElement>();
	/** Width the main scrollbar takes, so the header content can align with the page content. */
	let scrollbarWidth = $state(0);

	$effect(() => {
		if (typeof document !== 'undefined') {
			document.documentElement.lang = locale;
		}
	});

	// Visiting a locale-prefixed URL (including by editing the URL) makes that locale the
	// preferred one for future unprefixed redirects.
	$effect(() => {
		if (localeFromUrl) storeLocale(localeFromUrl);
	});

	$effect(() => {
		const main = mainElement;
		if (!main) return;

		const update = () => (scrollbarWidth = main.offsetWidth - main.clientWidth);
		update();

		// The content box resizes whenever the scrollbar appears or disappears.
		const observer = new ResizeObserver(update);
		if (contentElement) observer.observe(contentElement);
		window.addEventListener('resize', update);

		return () => {
			observer.disconnect();
			window.removeEventListener('resize', update);
		};
	});
</script>

{#snippet pageHeader()}
	{#if currentEntry}
		<div class={styles.pageHeader}>
			{#if trail.length > 1}
				<nav aria-label={t("Fil d'Ariadna", 'Breadcrumb')}>
					<ol class={styles.breadcrumbList}>
						{#each trail as entry, index (index)}
							<li class={styles.breadcrumbItem}>
								{#if index === trail.length - 1}
									<span class={styles.breadcrumbCurrent} aria-current="page">
										{pageTitle ?? entry.title}
									</span>
								{:else if entry.url}
									<a class={styles.breadcrumbLink} href={entry.url}>
										{entry.title}
									</a>
								{:else}
									<span>{entry.title}</span>
								{/if}
							</li>
						{/each}
					</ol>
				</nav>
			{/if}
			<h1 class={styles.pageTitle}>{pageTitle ?? currentEntry.title}</h1>
		</div>
	{/if}
{/snippet}

<svelte:head>
	<link rel="icon" href={favicon} />
	{#if hasLocale}
		<title>{documentTitle}</title>
		{#each alternateLinks as alternate (alternate.locale)}
			<link rel="alternate" hreflang={alternate.locale} href={alternate.href} />
		{/each}
	{/if}
</svelte:head>

{#if hasLocale}
	<div class={styles.layout} style="--scrollbar-width: {scrollbarWidth}px">
		<header class={styles.header}>
			<div class={cx(styles.headerContent, styles.headerContentLayout)}>
				<div class={styles.logoWrapper}>
					<img class={styles.logo} src={logoUrl} alt={siteName} />
				</div>
				<Navigation {entries} bind:unfolded />
				<LanguageSwitcher class={styles.languageSwitcher} />
			</div>
		</header>

		{#if unfolded}
			<button
				class={styles.backdrop}
				type="button"
				aria-label={t('Tanca el menú', 'Close menu')}
				onclick={() => (unfolded = false)}
			></button>
		{/if}

		<main class={styles.main} bind:this={mainElement}>
			{#if fullBleed}
				<div class={styles.pageHeaderBar}>
					{@render pageHeader()}
				</div>
			{/if}
			<div
				class={fullBleed ? styles.mainContentFullBleed : styles.mainContent}
				bind:this={contentElement}
			>
				{#if !fullBleed}
					{@render pageHeader()}
				{/if}
				{@render children()}
			</div>
		</main>
	</div>
{:else}
	{@render children()}
{/if}
