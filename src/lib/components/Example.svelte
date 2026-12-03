<script lang="ts" module>
	import * as css from '#lib/styles';

	const getStyles = css.declare({
		example: {
			fontStyle: 'italic',
			backgroundColor: css.palette.wheat,
			...css.vmargin(css.spacing.md),
			...css.vpadding(css.spacing.sm),
			...css.hpadding(css.spacing.md),
			borderLeft: `4px solid ${css.palette.twine}80`
		},
		markdown: {}
	});

	const styles = getStyles();
</script>

<script lang="ts">
	import Markdown from './Markdown.svelte';
	import { standardAttributes, type StandardAttributeProps } from './utils';

	interface Props extends StandardAttributeProps {
		markdown: string;
	}

	const { markdown, ...attributes }: Props = $props();
</script>

<aside {...standardAttributes(attributes, styles.example)}>
	<Markdown class={styles.markdown} {markdown} />
</aside>
