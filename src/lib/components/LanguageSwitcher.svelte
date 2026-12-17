<script lang="ts" module>
	import * as css from '#lib/styles';

	const getStyles = css.declare({
		switcher: {
			...css.row('xs'),
			alignItems: 'center',
			gap: css.spacing.xs,
			marginRight: css.spacing.md,
			fontSize: '0.85em',
			color: css.palette.sandal
		},
		link: {
			padding: '0.15em 0.4em',
			border: `1px solid ${css.palette.gurkha}`,
			borderRadius: '0.2em',
			color: 'inherit',
			textDecoration: 'none',
			fontWeight: 600,
			'&:hover': {
				backgroundColor: css.palette.ivory
			},
			'&:focus-visible': {
				outline: css.focus.outline,
				outlineOffset: '2px'
			}
		},
		active: {
			backgroundColor: css.palette.carrara,
			color: css.palette.buccaneer,
			fontWeight: 900
		}
	});

	const styles = getStyles();
</script>

<script lang="ts">
	import { browser } from '$app/env';
	import { page } from '$app/state';
	import { getLocale } from '#lib/context/locale';
	import { locales, localeNames, type Locale } from '#lib/i18n/locales';
	import { translate } from '#lib/i18n/localized';
	import { switchLocalePath } from '#lib/i18n/paths';
	import { storeLocale } from '#lib/i18n/preferred-locale';

	const locale = $derived(getLocale());
	const label = $derived(translate({ ca: 'Idioma', en: 'Language' }, locale));
	let search = $state('');

	$effect(() => {
		if (browser) search = window.location.search;
	});

	function selectLocale(target: Locale) {
		storeLocale(target);
	}
</script>

<nav class={styles.switcher} aria-label={label}>
	{#each locales as target (target)}
		<a
			class={styles.link}
			class:active={target === locale}
			href={`${switchLocalePath(page.url.pathname, target)}${search}`}
			hreflang={target}
			lang={target}
			aria-current={target === locale ? 'true' : undefined}
			onclick={() => selectLocale(target)}
		>
			{localeNames[target]}
		</a>
	{/each}
</nav>
