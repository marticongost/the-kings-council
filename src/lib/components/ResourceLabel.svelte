<script lang="ts" module>
	import { getResource, type ResourceType } from '#lib/models/resources';
	import * as css from '#lib/styles';
	import InlineSvg from './InlineSvg.svelte';

	const getStyles = css.declare({
		resourceDisplay: {},
		icon: {
			color: css.palette.wood
		},
		name: {
			fontWeight: 'bold'
		}
	});

	const styles = getStyles();
</script>

<script lang="ts">
	import { getLocale } from '#lib/context/locale';
	import { standardAttributes, type StandardAttributeProps } from './utils';

	interface Props extends StandardAttributeProps {
		resource: ResourceType;
		amount?: number;
	}

	const { resource, ...attributes }: Props = $props();
	const locale = $derived(getLocale());
</script>

<span {...standardAttributes(attributes, styles.resourceDisplay)}>
	<InlineSvg class={styles.icon} src="resources/{resource}.svg" />
	<span class={styles.name}>
		{getResource(resource, locale).title}
	</span>
</span>
