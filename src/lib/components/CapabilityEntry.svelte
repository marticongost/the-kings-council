<script lang="ts" module>
	import * as css from '#lib/styles';

	const getStyles = css.declare({
		entry: {
			...css.column('xs'),
			padding: css.spacing.sm,
			border: `1px solid ${css.palette.gurkha}`,
			borderRadius: '0.4em',
			backgroundColor: css.palette.linen,
			color: css.text.regularColor,
			fontFamily: css.fonts.text,
			lineHeight: '1em'
		},
		cardTitle: {
			fontSize: '0.75em',
			fontWeight: 900,
			fontFamily: css.fonts.heading,
			color: css.palette.sandal,
			textTransform: 'uppercase',
			letterSpacing: '0.02em'
		},
		discard: {
			...css.row('xs'),
			marginTop: css.spacing.xs,
			paddingTop: css.spacing.xs,
			borderTop: `1px dotted ${css.palette.moonMist}`,
			fontSize: '0.7em',
			color: css.text.subtleColor
		}
	});

	const styles = getStyles();
</script>

<script lang="ts">
	import { standardAttributes, type StandardAttributeProps } from './utils';
	import CapabilityDisplay from './CapabilityDisplay.svelte';
	import CostDisplay from './CostDisplay.svelte';
	import Text from './Text.svelte';
	import type { CardCapability } from '#lib/models/cardcapabilities';

	interface Props extends StandardAttributeProps {
		cardCapability: CardCapability;
		/** Renders the `{input …}` and `{perm-input …}` marks of the capability as form controls. */
		editable?: boolean;
		/** Prefix identifying the capability's input marks in the surrounding input state. */
		inputKey?: string;
	}

	const { cardCapability, editable = false, inputKey, ...attributes }: Props = $props();
</script>

<div {...standardAttributes(attributes, styles.entry)} data-type={cardCapability.card.type}>
	<div class={styles.cardTitle}>{cardCapability.card.title}</div>
	<CapabilityDisplay capability={cardCapability.capability} {editable} {inputKey} markBox={false} />
	{#if cardCapability.card.type === 'tactic' && !cardCapability.card.discardBonus.empty()}
		<div class={styles.discard}>
			<span><Text ca="... o descartar per" en="... or discard for" /></span>
			<CostDisplay cost={cardCapability.card.discardBonus} />
		</div>
	{/if}
</div>
