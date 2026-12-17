<script lang="ts" module>
	import * as css from '#lib/styles';
	import InlineSvg from './InlineSvg.svelte';

	const getStyles = css.declare({
		dangerLabel: {},
		icon: {
			color: css.palette.petal
		},
		name: {
			fontWeight: 'bold'
		}
	});

	const styles = getStyles();
</script>

<script lang="ts">
	import Text from './Text.svelte';
	import { standardAttributes, type StandardAttributeProps } from './utils';

	type Props = StandardAttributeProps;

	const { ...attributes }: Props = $props();
</script>

<span {...standardAttributes(attributes, styles.dangerLabel)}>
	<InlineSvg class={styles.icon} src="keywords/danger.svg" />
	<span class={styles.name}><Text ca="Perill" en="Danger" /></span>
</span>
