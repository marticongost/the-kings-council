<script lang="ts" module>
	import * as css from '#lib/styles';
	import { cardsCatalog } from '#lib/data/catalog';
	import type { Card } from '#lib/models/cards';
	import { deckIdOf, type DeckId } from './types';

	const backScale = 0.4;
	const backWidth = css.cards.tall.width * backScale;
	const backHeight = css.cards.tall.height * backScale;
	const layerOffset = 2;
	const stackWidth = backWidth + layerOffset * 2;
	const stackHeight = backHeight + layerOffset * 2;

	const mm = (value: number) => `${value}mm`;

	const getStyles = css.declare({
		deck: {
			...css.column('xs'),
			minWidth: 0
		},
		columns: {
			display: 'grid',
			gridTemplateColumns: `repeat(2, ${mm(stackWidth)})`,
			gap: css.spacing.sm,
			alignItems: 'start'
		},
		deckStack: {
			position: 'relative',
			width: mm(stackWidth),
			height: mm(stackHeight),
			cursor: 'grab',
			borderRadius: '1mm',
			alignSelf: 'start'
		},
		deckStackEmpty: {
			cursor: 'default',
			opacity: 0.5
		},
		over: {
			outline: `2px solid ${css.palette.sandal}`,
			outlineOffset: '3px'
		},
		back: {
			position: 'absolute',
			width: mm(backWidth),
			height: mm(backHeight),
			overflow: 'hidden',
			borderRadius: '1mm',
			border: `1px solid ${css.palette.gurkha}`,
			backgroundColor: css.palette.sandal,
			boxShadow: '0.5mm 0.5mm 1mm rgba(0,0,0,0.25)'
		},
		backBottom: {
			left: mm(layerOffset * 2),
			top: mm(layerOffset * 2)
		},
		backMiddle: {
			left: mm(layerOffset),
			top: mm(layerOffset)
		},
		backTop: {
			left: 0,
			top: 0
		},
		scaler: {
			transform: `scale(${backScale})`,
			transformOrigin: 'top left'
		}
	});

	const styles = getStyles();

	/** Face-down decks still render a back when empty, using any card of the deck. */
	function representativeCard(deckId: DeckId, locale: Locale): Card | undefined {
		return cardsCatalog.all(locale).find((card) => deckIdOf(card) === deckId);
	}
</script>

<script lang="ts">
	import { cx } from '@emotion/css';
	import CardBack from '#lib/components/CardBack.svelte';
	import { getLocale } from '#lib/context/locale';
	import type { Locale } from '#lib/i18n/locales';
	import { translate } from '#lib/i18n/localized';
	import { getProperty } from '#lib/models/properties';
	import type { SimulatorState } from './simulatorstate.svelte';
	import { deckCardType, simulatorDragMime, type DragPayload } from './types';
	import CardZone from './CardZone.svelte';
	import CountBadge from './CountBadge.svelte';

	interface Props {
		simulator: SimulatorState;
		deckId: DeckId;
	}

	const { simulator, deckId }: Props = $props();
	const locale = $derived(getLocale());
	const t = (ca: string, en: string) => translate({ ca, en }, locale);

	const title = $derived.by(() => {
		const typeTitle = getProperty(deckCardType(deckId), locale).title;
		if (deckId === 'collective-goal')
			return t(`${typeTitle} (col·lectiu)`, `${typeTitle} (collective)`);
		if (deckId === 'personal-goal') return t(`${typeTitle} (personal)`, `${typeTitle} (personal)`);
		return typeTitle;
	});
	const deck = $derived(simulator.decks[deckId]);
	const count = $derived(deck.length);
	const backCard = $derived.by(() => {
		const top = deck[deck.length - 1];
		return (top ? simulator.cardOf(top) : undefined) ?? representativeCard(deckId, locale);
	});

	let isOver = $state(false);

	function hasSimulatorPayload(event: DragEvent): boolean {
		return event.dataTransfer?.types.includes(simulatorDragMime) ?? false;
	}

	function onDragStart(event: DragEvent) {
		if (count === 0 || !event.dataTransfer) {
			event.preventDefault();
			return;
		}
		const payload: DragPayload = { source: { kind: 'deck', deckId } };
		event.dataTransfer.setData(simulatorDragMime, JSON.stringify(payload));
		event.dataTransfer.effectAllowed = 'move';
	}

	function onDragOver(event: DragEvent) {
		if (!hasSimulatorPayload(event)) return;
		event.preventDefault();
		if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
		isOver = true;
	}

	function onDragLeave(event: DragEvent) {
		const target = event.currentTarget;
		const related = event.relatedTarget;
		if (target instanceof Node && related instanceof Node && target.contains(related)) return;
		isOver = false;
	}

	function onDrop(event: DragEvent) {
		isOver = false;
		const raw = event.dataTransfer?.getData(simulatorDragMime);
		if (!raw) return;
		event.preventDefault();

		try {
			const payload = JSON.parse(raw) as DragPayload;
			simulator.moveCard(payload.source, { kind: 'deck', deckId }, payload.uid);
		} catch {
			// Ignore malformed payloads from outside the simulator.
		}
	}
</script>

<section class={styles.deck} aria-label={title}>
	<div class={styles.columns}>
		<div
			class={cx(styles.deckStack, count === 0 && styles.deckStackEmpty, isOver && styles.over)}
			draggable={count > 0}
			role="group"
			aria-label={t(`Baralla de ${title}: ${count} cartes`, `${title} deck: ${count} cards`)}
			title={t('Arrossega per robar la carta superior', 'Drag to draw the top card')}
			ondragstart={onDragStart}
			ondragover={onDragOver}
			ondragleave={onDragLeave}
			ondrop={onDrop}
		>
			{#if backCard}
				<span class={cx(styles.back, styles.backBottom)} aria-hidden="true">
					<CardBack card={backCard} class={styles.scaler} />
				</span>
				<span class={cx(styles.back, styles.backMiddle)} aria-hidden="true">
					<CardBack card={backCard} class={styles.scaler} />
				</span>
				<span class={cx(styles.back, styles.backTop)} aria-hidden="true">
					<CardBack card={backCard} class={styles.scaler} />
				</span>
			{/if}
			<CountBadge {count} />
		</div>

		<CardZone
			{simulator}
			cards={simulator.discards[deckId]}
			zone={{ kind: 'discard', deckId }}
			ariaLabel={t('Descarts', 'Discards')}
			emptyIcon="ui/discard.svg"
			pile
			height={mm(stackHeight)}
		/>
	</div>
</section>
