<script lang="ts" module>
	import * as css from '#lib/styles';

	const getStyles = css.declare({
		slots: {
			display: 'grid',
			gridTemplateColumns: 'repeat(var(--law-slots, 3), minmax(0, 1fr))',
			gap: css.spacing.xs,
			alignItems: 'start'
		},
		slot: {
			...css.column('xs'),
			minWidth: 0,
			minHeight: '4.5em',
			padding: css.spacing.xs,
			border: `1px dashed ${css.palette.moonMist}`,
			borderRadius: '0.3em',
			backgroundColor: css.palette.carrara,
			alignItems: 'center',
			justifyContent: 'center'
		},
		expiration: {
			borderColor: css.palette.rose,
			backgroundColor: css.palette.blush
		},
		cost: {
			borderColor: css.palette.sandal,
			backgroundColor: css.palette.wheat
		},
		label: {
			fontFamily: css.fonts.number,
			fontSize: '0.75em',
			fontWeight: 900,
			color: css.palette.wood,
			whiteSpace: 'nowrap'
		},
		costLabel: {
			...css.row('xs'),
			alignItems: 'center',
			justifyContent: 'center'
		},
		powerIcon: {
			height: '1em',
			width: 'auto'
		},
		emptySlot: {
			color: css.text.subtleColor
		},
		neutralLabel: {
			opacity: 0.5
		}
	});

	const styles = getStyles();
</script>

<script lang="ts">
	import { cx } from '@emotion/css';
	import { cardsCatalog } from '#lib/data/catalog';
	import { getLocale } from '#lib/context/locale';
	import { translate } from '#lib/i18n/localized';
	import { lawRowSize, lawSlotLayout } from '#lib/models/lawrow';
	import CardPill from './CardPill.svelte';
	import IconButton from '#lib/components/IconButton.svelte';
	import InlineSvg from '#lib/components/InlineSvg.svelte';
	import PanelSection from './PanelSection.svelte';
	import type { SimulatorState } from './simulatorstate.svelte';
	import { cardDropHandlers } from './cardDrop';
	import type { Zone } from './types';

	interface Props {
		simulator: SimulatorState;
	}

	const { simulator }: Props = $props();

	const locale = $derived(getLocale());
	const t = (ca: string, en: string) => translate({ ca, en }, locale);
	const lawsZone: Zone = { kind: 'laws' };
	const target = $derived(lawRowSize(simulator.players.length));
	const layout = $derived(lawSlotLayout(target));
	const lawsBySlot = $derived(new Map(simulator.laws.map((ref) => [ref.slot, ref])));
	let isOver = $state(false);

	const drop = cardDropHandlers({
		simulator: () => simulator,
		zone: () => lawsZone,
		onOverChange: (value) => (isOver = value)
	});
</script>

<PanelSection
	title={t('Lleis disponibles', 'Available laws')}
	role="group"
	{isOver}
	contentClass={styles.slots}
	ondragover={drop.ondragover}
	ondragleave={drop.ondragleave}
	ondrop={drop.ondrop}
	style={`--law-slots: ${target}`}
>
	{#snippet actions()}
		<IconButton
			src="ui/refill.svg"
			label={t('Reomple les lleis', 'Refill the laws')}
			onclick={() => simulator.refillLaws()}
		/>
	{/snippet}

	{#each layout as slot (slot.index)}
		{@const ref = lawsBySlot.get(slot.index)}
		{@const card = ref ? cardsCatalog.byId(ref.cardId, locale) : null}
		<div
			class={cx(
				styles.slot,
				slot.expiration && styles.expiration,
				slot.powerCost > 0 && styles.cost
			)}
			role="listitem"
		>
			{#if slot.expiration}
				<span class={styles.label}>{t('Caduca', 'Expires')}</span>
			{:else if slot.powerCost > 0}
				<span class={cx(styles.label, styles.costLabel)}>
					<span>+{slot.powerCost}</span>
					<InlineSvg class={styles.powerIcon} src="resources/power.svg" />
				</span>
			{:else}
				<span class={cx(styles.label, styles.neutralLabel)}>·</span>
			{/if}
			{#if ref && card}
				<CardPill {card} {simulator} source={lawsZone} uid={ref.uid} />
			{:else}
				<span class={styles.emptySlot}>—</span>
			{/if}
		</div>
	{/each}
</PanelSection>
