<script lang="ts" module>
	import { getKingdomStat, type KingdomStatType } from '#lib/models/kingdomstats';
	import * as css from '#lib/styles';
	import KingdomStatIcon from './KingdomStatIcon.svelte';

	const getStyles = css.declare({
		kingdomStatDisplay: {},
		icon: {},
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
		stat: KingdomStatType;
		amount?: number;
	}

	const { stat, ...attributes }: Props = $props();
	const locale = $derived(getLocale());
</script>

<span {...standardAttributes(attributes, styles.kingdomStatDisplay)}>
	<KingdomStatIcon class={styles.icon} {stat} />
	<span class={styles.name}>
		{getKingdomStat(stat, locale).title}
	</span>
</span>
