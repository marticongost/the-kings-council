<script lang="ts" module>
	import * as css from '#lib/styles';

	const getStyles = css.declare({
		headerActions: {
			marginLeft: 'auto'
		},
		selected: {
			outline: `2px solid ${css.palette.cedar}88`,
			outlineOffset: '-2px'
		},
		hint: {
			margin: 0,
			fontSize: '0.85em',
			fontStyle: 'italic',
			color: css.text.subtleColor
		}
	});

	const styles = getStyles();
</script>

<script lang="ts">
	import IconButton from '#lib/components/IconButton.svelte';
	import Panel from '#lib/components/Panel.svelte';
	import Text from '#lib/components/Text.svelte';
	import { getLocale } from '#lib/context/locale';
	import { translate } from '#lib/i18n/localized';
	import PlayerGroup from './PlayerGroup.svelte';
	import { playerDropHandlers } from './playerDrop';
	import { useSelection } from './selection.svelte';
	import type { SimulatorState } from './simulatorstate.svelte';
	import { independentKingdomId } from './types';

	interface Props {
		simulator: SimulatorState;
	}

	const { simulator }: Props = $props();

	const locale = $derived(getLocale());
	const t = (ca: string, en: string) => translate({ ca, en }, locale);

	const selection = useSelection();
	const selected = $derived(selection.kingdoms.has(independentKingdomId));
	const independents = $derived(simulator.independentPlayers());

	function onclick(event: MouseEvent) {
		event.stopPropagation();
		if (
			event.target instanceof Element &&
			event.target.closest('button, a, input, select, textarea')
		) {
			return;
		}
		selection.select('kingdom', independentKingdomId, event.ctrlKey || event.metaKey);
	}

	let isOver = $state(false);

	const drop = playerDropHandlers({
		simulator: () => simulator,
		kingdomId: () => null,
		onOverChange: (value) => (isOver = value)
	});
</script>

<Panel
	title={t('Jugadors independents', 'Independent players')}
	{isOver}
	ondragover={drop.ondragover}
	ondragleave={drop.ondragleave}
	ondrop={drop.ondrop}
	class={selected ? styles.selected : undefined}
	data-simulator-kingdom={independentKingdomId}
	aria-current={selected ? 'true' : undefined}
	tabindex="-1"
	{onclick}
>
	{#snippet header()}
		<div class={styles.headerActions}>
			<IconButton
				src="ui/add-player.svg"
				label={t('Afegeix jugador sense regne', 'Add kingdomless player')}
				onclick={() => simulator.addPlayer()}
			/>
		</div>
	{/snippet}

	<p class={styles.hint}>
		<Text
			ca="Els jugadors sense regne no tenen indicadors ni poden complir objectius que depenguin d'un regne. Les crisis que depenen d'un indicador se substitueixen per una altra crisi de la reserva general."
			en="Kingdomless players have no indications and cannot complete goals that depend on a kingdom. Crises that depend on an indication are replaced by another crisis from the general reserve."
		/>
	</p>

	<PlayerGroup
		{simulator}
		players={independents}
		emptyLabel={t('Cap jugador sense regne', 'No kingdomless players')}
	/>
</Panel>
