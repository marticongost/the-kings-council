<script lang="ts" module>
	import { capabilityTypes, ConcreteCapability, type Capability } from '#lib/models/capabilities';
	import * as css from '#lib/styles';

	const { is } = css.traits(...capabilityTypes);

	const getStyles = css.declare({
		capabilityDisplay: {
			lineHeight: '1em',
			...css.column(),
			border: `2px solid ${css.palette.moonMist}`,
			borderRadius: '0.25em',
			boxShadow: `inset 0 0 0.5em ${css.palette.haze}`
		},
		icon: {
			flexShrink: 0,
			height: '1em',
			width: 'auto'
		},
		header: {
			...css.row('xs'),
			'--svg-color': css.palette.dawn,
			color: css.palette.wood,
			padding: css.spacing.xs,
			borderTopLeftRadius: '0.25em',
			borderTopRightRadius: '0.25em'
		},
		title: {
			fontSize: '0.8em',
			fontFamily: css.fonts.heading,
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
		body: {
			padding: css.spacing.sm,
			paddingTop: css.spacing.xs,
			fontSize: '0.75em'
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
	import CostDisplay from './CostDisplay.svelte';
	import { getCapabilityIcon, getCapabilityTitle } from '#lib/cardattributes';

	interface Props extends StandardAttributeProps {
		capability: Capability;
		/** Renders the `{input …}` marks as form controls. */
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

<div {...standardAttributes(attributes, styles.capabilityDisplay)}>
	<div class={styles.header}>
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
	</div>
	<div class={styles.body}>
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
	</div>
</div>
