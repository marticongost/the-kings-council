<script lang="ts" module>
	import * as css from '#lib/styles';

	const panelTypes = ['standard', 'hidden', 'test', 'reward', 'penalty'] as const;
	export type PanelType = (typeof panelTypes)[number];

	const { is } = css.traits(...panelTypes, 'withHeader');

	const getStyles = css.declare({
		panel: {
			lineHeight: '1em',
			...css.column(),
			'--tint': css.palette.haze,
			border: '2px solid color-mix(in oklab, var(--tint), black 10%)',
			borderRadius: '0.25em',
			boxShadow: 'inset 0 0 0.5em var(--tint)',
			backgroundColor: 'color-mix(in oklab, var(--tint), white 90%)',
			[is('hidden')]: {
				'--tint': css.palette.dawn
			},
			[is('test')]: {
				'--tint': css.palette.sand,
				'--heading-color': css.palette.twine,
				'--highlight-color': css.palette.twine
			},
			[is('reward')]: {
				'--tint': css.palette.paleGreen,
				'--heading-color': css.palette.green,
				'--highlight-color': css.palette.green
			},
			[is('penalty')]: {
				'--tint': css.palette.paleRose,
				'--heading-color': css.palette.buccaneer,
				'--highlight-color': css.palette.buccaneer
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
			fontSize: '0.75em',
			[is('withHeader')]: {
				paddingTop: 0
			}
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
	const styles = $derived(getStyles({ [type]: true, withHeader: !!header }));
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
