import { describe, expect, it } from 'vitest';
import { cardsCatalog } from '#lib/data/catalog';

const kingdomDependentCrises = [
	'invaders',
	'rebellion',
	'divine-punishment',
	'dark-age',
	'kings-madness'
] as const;

const kingdomDependentGoals = [
	// Biggest hoarder goals
	'ambitious',
	'arcanist',
	'calculating',
	'crime-lord',
	'delusions-of-grandeur',
	'distinguished',
	'favoured',
	'glutton',
	'greedy',
	'land-owner',
	'magnetic',
	'mighty',
	'opulent',
	'pious',
	'reserved',
	// Resource higher than kingdom stat goals
	'hegemonic',
	'monopolist',
	'opportunist',
	'zealot',
	// High and low kingdom stat goals
	'autarchic',
	'black-sheep',
	'faithful',
	'heretic',
	'industrialist',
	'militarist',
	'pacifist',
	'patriot',
	// Other goals tied to a kingdom
	'bureaucrat',
	'extremist',
	'foreign-agent',
	'libertarian',
	'moderate',
	'rebel'
] as const;

describe('kingdomless players', () => {
	it('replace stat-dependent crises with one from the general crisis reserve', () => {
		for (const id of kingdomDependentCrises) {
			const card = cardsCatalog.byId(id);
			expect(card?.type, id).toBe('crisis');
			const reaction = card?.capabilities.find((capability) => capability.type === 'reaction');
			expect(reaction?.effects, id).toContain('reserva general');
		}
	});

	it('cannot fulfil goals tied to a kingdom without belonging to one at game end', () => {
		for (const id of kingdomDependentGoals) {
			const card = cardsCatalog.byId(id);
			expect(card?.type, id).toBe('goal');
			const gameEnd = card?.capabilities.find(
				(capability) => capability.type === 'reaction' && capability.trigger.type === 'gameEnd'
			);
			expect(gameEnd?.effects, id).toContain('no pots complir aquest objectiu');
		}
	});

	it('keeps the Independent goal available to kingdomless players', () => {
		const goal = cardsCatalog.byId('independant');
		expect(goal?.type).toBe('goal');
		expect(goal?.capabilities.map((capability) => capability.effects)).not.toContainEqual(
			expect.stringContaining('no pots complir aquest objectiu')
		);
	});

	it('lets a deposed king still fulfil the Usurper goal', () => {
		const goal = cardsCatalog.byId('usurper');
		expect(goal?.type).toBe('goal');
		expect(goal?.capabilities).toContainEqual(
			expect.objectContaining({
				trigger: expect.objectContaining({ type: 'gameStart' }),
				effects: expect.stringContaining('{input kingdom}')
			})
		);
		expect(goal?.capabilities).toContainEqual(
			expect.objectContaining({
				effects: expect.stringContaining('{input check}')
			})
		);
		expect(goal?.capabilities).not.toContainEqual(
			expect.objectContaining({
				effects: expect.stringContaining('no pots complir aquest objectiu')
			})
		);
	});
});
