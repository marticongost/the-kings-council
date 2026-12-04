<script lang="ts" module>
	import * as css from '#lib/styles';

	const panelTypes = ['standard', 'test', 'reward', 'penalty'] as const;
	export type PanelType = (typeof panelTypes)[number];

	const { is } = css.traits(...panelTypes);

	const getStyles = css.declare({
		panel: {
			lineHeight: '1em',
			...css.column(),
			'--tint': css.palette.haze,
			border: '2px solid var(--tint)',
			borderRadius: '0.25em',
			boxShadow: 'inset 0 0 0.5em var(--tint)',
			[is('test')]: {
				'--tint': css.palette.sand
			},
			[is('reward')]: {
				'--tint': css.palette.paleGreen
			},
			[is('penalty')]: {
				'--tint': css.palette.paleRose
			}
		},
		header: {
			...css.row('xs'),
			'--svg-color': css.palette.dawn,
			color: css.palette.wood,
			padding: css.spacing.xs,
			borderTopLeftRadius: '0.25em',
			borderTopRightRadius: '0.25em'
		},
		body: {
			padding: css.spacing.sm,
			paddingTop: css.spacing.xs,
			fontSize: '0.75em'
		}
	});
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import { standardAttributes, type StandardAttributeProps } from './utils';

	interface Props extends StandardAttributeProps {
		/** Content rendered in the panel header; when omitted, the header is not rendered. */
		header?: Snippet;
		/** Colors the panel: neutral, or the orange/green/red tints of its sections. */
		type?: PanelType;
		/** Panel body content. */
		children: Snippet;
	}

	const { header, type = 'standard', children, ...attributes }: Props = $props();
	const styles = $derived(getStyles({ [type]: true }));
</script>

<div {...standardAttributes(attributes, styles.panel)}>
	{#if header}
		<div class={styles.header}>
			{@render header()}
		</div>
	{/if}
	<div class={styles.body}>
		{@render children()}
	</div>
</div>
