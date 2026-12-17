<script lang="ts" module>
	import * as css from '#lib/styles';

	const getStyles = css.declare({
		overlay: {
			position: 'fixed',
			inset: 0,
			zIndex: 200,
			display: 'flex',
			alignItems: 'flex-start',
			justifyContent: 'center',
			padding: css.spacing.lg,
			backgroundColor: 'rgba(51, 15, 27, 0.5)',
			overflow: 'auto'
		},
		dialog: {
			width: 'min(90em, 96vw)',
			maxHeight: '90vh',
			overflow: 'auto',
			outline: 'none'
		},
		headerActions: {
			marginLeft: 'auto'
		},
		lists: {
			...css.column('lg')
		},
		resources: {
			...css.row('lg'),
			flexWrap: 'wrap'
		},
		indications: {
			...css.row(),
			flexWrap: 'wrap',
			gap: css.spacing.xl
		},
		indication: {
			...css.row('md'),
			alignItems: 'center'
		},
		indicationLabel: {
			fontFamily: css.fonts.heading,
			fontSize: '0.9em',
			color: css.palette.wood,
			flexShrink: 0
		},
		indicationIcon: {
			height: '1.3em',
			width: 'auto',
			color: css.palette.dawn,
			flexShrink: 0
		},
		select: {
			flex: '1 1 auto',
			minWidth: 0,
			height: css.forms.controlHeight,
			boxSizing: 'border-box',
			margin: 0,
			padding: '0 0.5em',
			border: css.forms.controlBorder,
			borderRadius: '0.3em',
			backgroundColor: css.forms.controlBackgroundColor,
			color: 'inherit',
			font: 'inherit',
			fontVariantNumeric: 'lining-nums',
			cursor: 'pointer'
		},
		bidHint: {
			flexShrink: 0,
			fontFamily: css.fonts.number,
			fontSize: '0.85em',
			fontWeight: 900,
			color: css.palette.sandal
		},
		bidHintInvalid: {
			color: css.palette.red
		}
	});

	const styles = getStyles();
</script>

<script lang="ts">
	import IconButton from '#lib/components/IconButton.svelte';
	import InlineSvg from '#lib/components/InlineSvg.svelte';
	import Panel from '#lib/components/Panel.svelte';
	import { cx } from '@emotion/css';
	import { provideCapabilityInputs, type CapabilityInputs } from '#lib/components/capabilityinputs';
	import Text from '#lib/components/Text.svelte';
	import { getLocale } from '#lib/context/locale';
	import { translate } from '#lib/i18n/localized';
	import { getResource } from '#lib/models/resources';
	import CapabilityPlanner from './CapabilityPlanner.svelte';
	import Counter from './Counter.svelte';
	import { crisisContributionResources } from './crisiscontributions';
	import PanelSection from './PanelSection.svelte';
	import { usePlans } from './plans.svelte';
	import type { SimulatorState } from './simulatorstate.svelte';
	import { playerResourceTypes } from './types';

	interface Props {
		simulator: SimulatorState;
	}

	const { simulator }: Props = $props();

	const locale = $derived(getLocale());
	const t = (ca: string, en: string) => translate({ ca, en }, locale);

	const plans = usePlans();
	/** Infamy cannot be spent on costs, so it has no planned spend counter. */
	const spendableResourceTypes = playerResourceTypes.filter((resource) => resource !== 'infamy');
	const player = $derived(
		simulator.players.find((candidate) => candidate.id === plans.playerId) ?? null
	);
	const plan = $derived(player ? simulator.planOf(player) : null);
	const capabilities = $derived(player ? simulator.plannableCapabilities(player) : []);
	const actionCapabilities = $derived(
		capabilities.filter((capability) => capability.cardCapability.capability.type === 'action')
	);
	const secretCapabilities = $derived(
		capabilities.filter((capability) => capability.cardCapability.capability.type === 'secret')
	);
	const crisis = $derived(player ? simulator.kingdomCrisis(player.kingdomId) : null);
	const contributionResources = $derived(crisis ? crisisContributionResources(crisis) : []);

	/** Cards available in the assets market, without repeating cards of the same catalog entry. */
	const marketCards = $derived(
		simulator.market.flatMap((ref) => {
			const card = simulator.cardOf(ref);
			return card ? [card] : [];
		})
	);
	const uniqueMarketCards = $derived(
		marketCards.filter(
			(card, index) => marketCards.findIndex((candidate) => candidate.id === card.id) === index
		)
	);

	const capabilityInputs: CapabilityInputs = {
		value: (key) => (player ? simulator.planInput(player.id, key) : ''),
		setValue: (key, value) => {
			if (player) simulator.setPlanInput(player.id, key, value);
		},
		get players() {
			return simulator.players.map((candidate) => ({ value: candidate.id, label: candidate.name }));
		},
		get kingdoms() {
			return simulator.kingdoms.map((kingdom) => ({ value: kingdom.id, label: kingdom.name }));
		}
	};

	provideCapabilityInputs(capabilityInputs);

	let dialog = $state<HTMLDivElement>();

	$effect(() => {
		dialog?.focus();
	});

	// The modal captures the keyboard, so Escape is handled by a direct listener: delegated
	// `svelte:window` key handlers may be skipped once another handler has the event.
	$effect(() => {
		if (!player) return;

		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key !== 'Escape') return;
			event.preventDefault();
			event.stopPropagation();
			plans.close();
		};

		window.addEventListener('keydown', onKeyDown);
		return () => window.removeEventListener('keydown', onKeyDown);
	});

	function closeOnBackdrop(event: MouseEvent) {
		if (event.target === event.currentTarget) plans.close();
	}

	function confirm() {
		if (!player) return;
		simulator.confirmPlan(player.id);
		plans.close();
	}
</script>

{#if player && plan}
	<!-- svelte-ignore a11y_click_events_have_key_events -->
	<div class={styles.overlay} role="presentation" onclick={closeOnBackdrop}>
		<div
			class={styles.dialog}
			role="dialog"
			aria-modal="true"
			aria-label={t(`Pla de torn de ${player.name}`, `Turn plan for ${player.name}`)}
			tabindex="-1"
			bind:this={dialog}
			onclick={(event) => event.stopPropagation()}
		>
			<Panel title={t(`Pla de torn de ${player.name}`, `Turn plan for ${player.name}`)}>
				{#snippet header()}
					<div class={styles.headerActions}>
						<IconButton
							src="ui/reset.svg"
							label={t('Reinicia el pla', 'Reset the plan')}
							onclick={() => simulator.resetPlan(player.id)}
						/>
						<IconButton
							src="ui/confirm.svg"
							label={t('Confirma el pla', 'Confirm the plan')}
							onclick={confirm}
						/>
						<IconButton
							src="ui/close.svg"
							label={t('Tanca el pla', 'Close the plan')}
							onclick={() => plans.close()}
						/>
					</div>
				{/snippet}

				<div class={styles.lists}>
					<PanelSection title={t('Recursos', 'Resources')} ariaLabel={t('Recursos', 'Resources')}>
						<div class={styles.resources}>
							{#each spendableResourceTypes as resource (resource)}
								<Counter
									compact
									value={player.plannedSpend[resource] ?? 0}
									displayValue={player.resources[resource]}
									superscript={player.plannedSpend[resource] ?? 0}
									superscriptLabel={t('Despesa prevista', 'Planned spend')}
									label={getResource(resource, locale).title}
									editLabel={t(
										`la despesa prevista de ${getResource(resource, locale).title.toLowerCase()}`,
										`the planned spend of ${getResource(resource, locale).title.toLowerCase()}`
									)}
									min={0}
									onchange={(value) => simulator.setPlannedSpend(player.id, resource, value)}
								>
									{#snippet icon()}
										<InlineSvg class={styles.indicationIcon} src={`resources/${resource}.svg`} />
									{/snippet}
								</Counter>
							{/each}
						</div>
					</PanelSection>
					<PanelSection
						title={t('Indicacions', 'Indications')}
						ariaLabel={t('Indicacions', 'Indications')}
					>
						<div class={styles.indications}>
							<div class={styles.indication}>
								<span class={styles.indicationLabel}>
									<Text ca="Vigilància" en="Vigilance" />
								</span>
								<Counter
									compact
									value={player.vigilance}
									label={t('Vigilància', 'Vigilance')}
									min={0}
									onchange={(value) => simulator.setVigilance(player.id, value)}
								>
									{#snippet icon()}
										<InlineSvg class={styles.indicationIcon} src="resources/intrigue.svg" />
									{/snippet}
								</Counter>
							</div>

							{#each player.acquisitions as acquisition, index (index)}
								{@const payable = Math.min(
									acquisition.gold,
									player.resources.gold + player.resources.favour
								)}
								{@const effective = payable - simulator.assetsHeld(player)}
								<div class={styles.indication}>
									<span class={styles.indicationLabel}>
										<Text ca="Adquisició %(number)" en="Acquisition %(number)" number={index + 1} />
									</span>
									<select
										class={styles.select}
										aria-label={t(`Carta adquirida ${index + 1}`, `Acquired card ${index + 1}`)}
										value={acquisition.cardId ?? ''}
										onchange={(event) =>
											simulator.setAcquisition(player.id, index, {
												cardId: event.currentTarget.value || null
											})}
									>
										<option value="">—</option>
										{#each uniqueMarketCards as card (card.id)}
											<option value={card.id}>{card.title}</option>
										{/each}
									</select>
									<Counter
										compact
										value={acquisition.gold}
										label={t(
											`Or pagat per l'adquisició ${index + 1}`,
											`Gold paid for acquisition ${index + 1}`
										)}
										min={0}
										onchange={(value) =>
											simulator.setAcquisition(player.id, index, { gold: value })}
									>
										{#snippet icon()}
											<InlineSvg class={styles.indicationIcon} src="resources/gold.svg" />
										{/snippet}
									</Counter>
									{#if acquisition.cardId && acquisition.gold > 0}
										<span
											class={cx(styles.bidHint, effective <= 0 && styles.bidHintInvalid)}
											title={t(
												`Efectivitat de l'aposta: ${Math.max(0, payable)} − ${simulator.assetsHeld(player)} actius`,
												`Bid effectiveness: ${Math.max(0, payable)} − ${simulator.assetsHeld(player)} assets`
											)}
										>
											→ {Math.max(0, effective)}
										</span>
									{/if}
								</div>
							{/each}

							{#if contributionResources.length > 0}
								<div class={styles.indication}>
									<span class={styles.indicationLabel}>
										<Text ca="Contribució a la crisi" en="Crisis contribution" />
									</span>
									{#each contributionResources as resource (resource)}
										<Counter
											compact
											value={player.contribution[resource] ?? 0}
											label={getResource(resource, locale).title}
											min={0}
											onchange={(value) => simulator.setContribution(player.id, resource, value)}
										>
											{#snippet icon()}
												<InlineSvg
													class={styles.indicationIcon}
													src={`resources/${resource}.svg`}
												/>
											{/snippet}
										</Counter>
									{/each}
								</div>
							{/if}
						</div>
					</PanelSection>
					<CapabilityPlanner
						{simulator}
						playerId={player.id}
						listId="actions"
						title={t('Accions', 'Actions')}
						capabilities={actionCapabilities}
						planned={plan.actions}
						addLabel={t('Afegeix una acció', 'Add an action')}
						resetLabel={t('Buida les accions', 'Clear the actions')}
					/>
					<CapabilityPlanner
						{simulator}
						playerId={player.id}
						listId="secrets"
						title={t('Secrets', 'Secrets')}
						capabilities={secretCapabilities}
						planned={plan.secrets}
						addLabel={t('Afegeix un secret', 'Add a secret')}
						resetLabel={t('Buida els secrets', 'Clear the secrets')}
					/>
				</div>
			</Panel>
		</div>
	</div>
{/if}
