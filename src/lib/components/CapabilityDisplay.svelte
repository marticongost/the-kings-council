<script lang="ts" module>
	import { ConcreteCapability, type Capability } from '#lib/models/capabilities';
	import * as css from '#lib/styles';

	const variants = css.styleVariants(['regular', 'reaction']);

	const stylesFor = css.multipleStyles({
		capabilityDisplay: {
			lineHeight: '1em'
		},
		entry: {
			...css.column()
		},
		icon: {
			flexShrink: 0,
			height: '1em',
			width: 'auto'
		},
		header: {
			...css.row('xs'),
			backgroundColor: css.palette.haze,
			'--svg-color': css.palette.dawn,
			color: css.palette.wood,
			padding: css.spacing.xs,
			borderRadius: '0.25em',
			marginBottom: '0.25em'
		},
		title: {
			fontSize: '0.85em',
			fontFamily: css.fonts.heading,
			margin: 0,
			marginRight: 'auto',
			fontWeight: 600,
			[variants('regular')]: {
				fontWeight: 900
			},
			[variants('reaction')]: {
				fontStyle: 'italic'
			}
		},
		cost: {
			fontSize: '0.75em',
			color: css.palette.wood,
			'--svg-color': css.palette.wood
		},
		markBox: {
			flexShrink: 0,
			boxSizing: 'border-box',
			width: '0.6em',
			height: '0.6em',
			border: '1px dashed currentColor',
			borderRadius: '0.25em',
			backgroundColor: css.palette.white
		},
		body: {
			fontSize: '0.8em'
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
	const styles = $derived(stylesFor(capability.type === 'reaction' ? 'reaction' : 'regular'));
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
	<div class={styles.entry}>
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
</div>
