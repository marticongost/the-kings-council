<script lang="ts" module>
	import type { LocalizedText } from '#lib/i18n/localized';
	import { parse } from '#lib/models/effects';
	import * as css from '#lib/styles';

	const getStyles = css.declare({
		iconLegendTable: {},
		icon: {
			textAlign: 'center',
			width: '1%',
			whiteSpace: 'nowrap'
		}
	});

	const styles = getStyles();

	const rows: Array<{ icon: string; description: LocalizedText }> = [
		{
			icon: 'visible',
			description: {
				ca: 'Carta visible als altres jugadors',
				en: 'Card visible to the other players'
			}
		},
		{
			icon: 'hidden',
			description: {
				ca: 'Carta només visible al seu propietari',
				en: 'Card visible only to its owner'
			}
		},
		{
			icon: 'permanent',
			description: {
				ca: 'La carta no es pot donar o descartar',
				en: "This card can't be traded or discarded"
			}
		},
		{ icon: 'player', description: { ca: 'Un jugador', en: 'A player' } },
		{ icon: 'players', description: { ca: 'Múltiples jugadors', en: 'Multiple players' } },
		{ icon: 'kingdom', description: { ca: 'Regne', en: 'Kingdom' } },
		{
			icon: 'kingdom-member',
			description: { ca: 'Un membre del regne', en: 'A kingdom member' }
		},
		{
			icon: 'kingdom-members',
			description: { ca: 'Múltiples membres del regne', en: 'Multiple kingdom members' }
		},
		{
			icon: 'kingdom-stat-friction',
			description: {
				ca: 'Fricció (cost addicional) per modificar un {kingdom-stat}',
				en: 'Friction (additional cost) to modify a {kingdom-stat}'
			}
		},
		{
			icon: 'danger',
			description: {
				ca: 'Perill - risc i càstig creixent a mida que avança el joc',
				en: 'Danger - risk and punishment grow as the game progresses'
			}
		},
		{ icon: 'gold', description: { ca: 'Recurs (Or)', en: 'Resource (Gold)' } },
		{ icon: 'power', description: { ca: 'Recurs (Poder)', en: 'Resource (Power)' } },
		{ icon: 'strength', description: { ca: 'Recurs (Força)', en: 'Resource (Strength)' } },
		{ icon: 'faith', description: { ca: 'Recurs (Fè)', en: 'Resource (Faith)' } },
		{ icon: 'intrigue', description: { ca: 'Recurs (Intriga)', en: 'Resource (Intrigue)' } },
		{ icon: 'favour', description: { ca: 'Recurs (Favor)', en: 'Resource (Favour)' } },
		{ icon: 'any', description: { ca: 'Recurs (Qualsevol)', en: 'Resource (Any)' } },
		{ icon: 'prestige', description: { ca: 'Prestigi', en: 'Prestige' } },
		{ icon: 'infamy', description: { ca: 'Recurs (Infàmia)', en: 'Resource (Infamy)' } },
		{
			icon: 'half-rounding-down',
			description: {
				ca: 'Fracció ½ arrodonida cap avall',
				en: 'Fraction ½ rounded down'
			}
		},
		{
			icon: 'half-rounding-up',
			description: { ca: 'Fracció ½ arrodonida cap amunt', en: 'Fraction ½ rounded up' }
		},
		{
			icon: 'third-rounding-up',
			description: { ca: 'Fracció ⅓ arrodonida cap amunt', en: 'Fraction ⅓ rounded up' }
		},
		{
			icon: 'third-rounding-down',
			description: { ca: 'Fracció ⅓ arrodonida cap avall', en: 'Fraction ⅓ rounded down' }
		},
		{
			icon: 'stability',
			description: {
				ca: 'Indicador del regne (Estabilitat)',
				en: 'Kingdom stat (Stability)'
			}
		},
		{
			icon: 'wealth',
			description: { ca: 'Indicador del regne (Riquesa)', en: 'Kingdom stat (Wealth)' }
		},
		{
			icon: 'might',
			description: { ca: 'Indicador del regne (Exèrcit)', en: 'Kingdom stat (Might)' }
		},
		{
			icon: 'grace',
			description: { ca: 'Indicador del regne (Gràcia)', en: 'Kingdom stat (Grace)' }
		},
		{ icon: 'action', description: { ca: 'Capacitat (Acció)', en: 'Capability (Action)' } },
		{ icon: 'secret', description: { ca: 'Capacitat (Secret)', en: 'Capability (Secret)' } },
		{
			icon: 'reaction',
			description: { ca: 'Capacitat (Reacció)', en: 'Capability (Reaction)' }
		},
		{
			icon: 'indication',
			description: { ca: 'Capacitat (Indicació)', en: 'Capability (Indication)' }
		},
		{
			icon: 'constant',
			description: { ca: 'Capacitat (Constant)', en: 'Capability (Constant)' }
		}
	];
</script>

<script lang="ts">
	import EffectsChunks from './EffectsChunks.svelte';
	import Table, { type Props as TableProps } from './Table.svelte';
	import { standardAttributes } from './utils';
	import { getLocale } from '#lib/context/locale';
	import { translate } from '#lib/i18n/localized';
	import Text from './Text.svelte';

	export type Props = Omit<TableProps, 'children'>;

	const { ...attributes }: Props = $props();
	const locale = $derived(getLocale());
</script>

<Table {...standardAttributes(attributes, styles.iconLegendTable)}>
	<thead>
		<tr>
			<th class={styles.icon}><Text ca="Icona" en="Icon" /></th>
			<th><Text ca="Significat" en="Meaning" /></th>
		</tr>
	</thead>
	<tbody>
		{#each rows as row (row.icon)}
			<tr>
				<td class={styles.icon}><EffectsChunks chunks={parse(`{${row.icon}}`)} /></td>
				<td><EffectsChunks chunks={parse(translate(row.description, locale))} /></td>
			</tr>
		{/each}
	</tbody>
</Table>
