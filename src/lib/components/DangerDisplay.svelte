<script lang="ts" module>
	import * as css from '#lib/styles';

	const getStyles = css.declare({
		danger: {
			position: 'relative',
			display: 'inline-flex',
			alignItems: 'center',
			justifyContent: 'center',
			verticalAlign: 'middle',
			color: css.palette.petal
		},
		icon: {
			height: '1.3em',
			width: 'auto'
		},
		value: {
			position: 'absolute',
			inset: 0,
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
			fontFamily: css.fonts.number,
			fontSize: '1.1em',
			fontWeight: 900,
			textShadow: '0 0 0.5em rgba(0,0,0,0.3)',
			lineHeight: 1,
			color: css.palette.white
		}
	});

	const styles = getStyles();
</script>

<script lang="ts">
	import { getLocale } from '#lib/context/locale';
	import { translate } from '#lib/i18n/localized';
	import InlineSvg from './InlineSvg.svelte';
	import { standardAttributes, type StandardAttributeProps } from './utils';

	interface Props extends StandardAttributeProps {
		danger: number;
	}

	const { danger, ...attributes }: Props = $props();
	const locale = $derived(getLocale());
	const dangerTitle = $derived(translate({ ca: 'Perill', en: 'Danger' }, locale));
	const dangerLabel = $derived(
		translate({ ca: `Perill ${danger}`, en: `Danger ${danger}` }, locale)
	);
</script>

<span
	{...standardAttributes(attributes, styles.danger)}
	title={dangerTitle}
	role="img"
	aria-label={dangerLabel}
>
	<InlineSvg class={styles.icon} src="keywords/danger.svg" aria-hidden="true" />
	<span class={styles.value} aria-hidden="true">{danger}</span>
</span>
