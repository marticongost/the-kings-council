<script lang="ts" module>
	import { capabilityTypes, ConcreteCapability, type Capability } from '#lib/models/capabilities';
	import * as css from '#lib/styles';

	const { is } = css.traits(...capabilityTypes);

	const getStyles = css.declare({
		capabilityDisplay: {
			color: css.text.regularColor
		},
		icon: {
			flexShrink: 0,
			height: '1em',
			width: 'auto'
		},
		title: {
			fontSize: '0.8em',
			fontFamily: css.fonts.heading,
			color: css.text.headingColor,
			margin: 0,
			marginRight: 'auto',
			fontWeight: 900,
			[is('reaction')]: {
				fontWeight: 600,
				fontStyle: 'italic'
			}
		},
		cost: {
			fontSize: '0.8em',
			color: css.palette.wood,
			'--svg-color': css.palette.wood
		},
		markBox: {
			flexShrink: 0,
			boxSizing: 'border-box',
			'--size': '0.6em',
			width: 'var(--size)',
			height: 'var(--size)',
			border: '1px dashed currentColor',
			borderRadius: '0.25em',
			backgroundColor: css.palette.white,
			[is('secret')]: {
				'--size': '1em'
			}
		},
		restrictions: {
			display: 'block',
			fontStyle: 'italic',
			marginBottom: css.spacing.xs,
			color: css.palette.red
		}
	});
</script>

<script lang="ts">
	import { standardAttributes, type StandardAttributeProps } from './utils';
	import EffectsText from './EffectsText.svelte';
	import InlineSvg from './InlineSvg.svelte';
	import CardPanel from './CardPanel.svelte';
	import CostDisplay from './CostDisplay.svelte';
	import { getCapabilityIcon, getCapabilityTitle } from '#lib/cardattributes';

	interface Props extends StandardAttributeProps {
		capability: Capability;
		/** Renders the `{input …}` and `{perm-input …}` marks as form controls. */
		editable?: boolean;
		/** Prefix identifying the capability's input marks in the surrounding input state. */
		inputKey?: string;
		/** Renders the box the owner fills in by hand: the order of a secret, the use of an action. */
		markBox?: boolean;
	}

	const { capability, editable = false, inputKey, markBox = true, ...attributes }: Props = $props();
	const styles = $derived(getStyles({ [capability.type]: true }));
	const title = $derived(getCapabilityTitle(capability));

	/** Whether the owner marks the capability by hand, so its icon needs a box to be written on. */
	function isMarked({ type }: Capability): boolean {
		return type === 'secret' || type === 'action';
	}

	function inputKeyFor(role: string): string | undefined {
		return inputKey === undefined ? undefined : `${inputKey}:${role}`;
	}
</script>

<CardPanel
	{...standardAttributes(attributes, styles.capabilityDisplay)}
	type={capability.type === 'secret' || capability.type === 'indication' ? 'hidden' : 'standard'}
>
	{#snippet header()}
		<InlineSvg class={styles.icon} src={getCapabilityIcon(capability)} />
		<div class={styles.title}>
			{title}
		</div>
		{#if capability instanceof ConcreteCapability && !capability.cost.empty()}
			<CostDisplay class={styles.cost} cost={capability.cost} />
		{/if}
		{#if markBox && isMarked(capability)}
			<span class={styles.markBox} aria-hidden="true"></span>
		{/if}
	{/snippet}

	{#if capability instanceof ConcreteCapability && capability.restrictions}
		<div class={styles.restrictions}>
			<EffectsText
				effects={capability.restrictions}
				{editable}
				inputKey={inputKeyFor('restrictions')}
			/>
		</div>
	{/if}
	<EffectsText effects={capability.effects} {editable} inputKey={inputKeyFor('effects')} />
</CardPanel>
