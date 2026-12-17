<script lang="ts" module>
	import * as css from '#lib/styles';

	const getStyles = css.declare({
		crisis: {
			...css.column('0.3em')
		},
		heading: {
			color: css.text.headingColor
		},
		greaterEqual: {
			...css.hpadding('sm')
		},
		challengeIcon: {
			marginLeft: css.spacing.sm
		}
	});

	const styles = getStyles();
</script>

<script lang="ts">
	import { standardAttributes, type StandardAttributeProps } from './utils';
	import CapabilityInput from './CapabilityInput.svelte';
	import EffectsText from './EffectsText.svelte';
	import InlineSvg from './InlineSvg.svelte';
	import CardPanel from './CardPanel.svelte';
	import type { Crisis } from '#lib/models/cards';
	import { getCrisisToken } from '#lib/models/crisis-tokens';
	import { getLocale } from '#lib/context/locale';
	import { translate } from '#lib/i18n/localized';
	import Text from './Text.svelte';

	interface Props extends StandardAttributeProps {
		crisis: Crisis;
	}

	const { crisis, ...attributes }: Props = $props();
	const locale = $derived(getLocale());
	const challenge = getCrisisToken('challenge');
	const challengeTitle = $derived(translate(challenge.title, locale));
</script>

<div {...standardAttributes(attributes, styles.crisis)}>
	<CardPanel type="test">
		<strong class={styles.heading}><Text ca="Prova:" en="Test:" /></strong>
		<EffectsText effects={crisis.test} />
		<span class={styles.greaterEqual}>≥</span>
		<CapabilityInput format="number" />
		{#if crisis.challenge.text}
			<InlineSvg
				class={styles.challengeIcon}
				src="crisis-tokens/challenge.svg"
				title={challengeTitle}
				role="img"
				aria-label={challengeTitle}
			/>
			<EffectsText effects={crisis.challenge.text} />
		{/if}
	</CardPanel>
	<CardPanel type="reward">
		<strong class={styles.heading}><Text ca="Recompensa:" en="Reward:" /></strong>
		<EffectsText effects={crisis.highestContributionReward} />
	</CardPanel>
	<CardPanel type="penalty">
		<strong class={styles.heading}><Text ca="Penalització:" en="Penalty:" /></strong>
		<EffectsText effects={crisis.penalty} />
	</CardPanel>
</div>
