import { assertNever } from '#lib/components/utils';
import type { Locale } from '#lib/i18n/locales';
import { translate, type LocalizedText } from '#lib/i18n/localized';
import { type ResourceSetProps, ResourceSet } from './resourcesets';
import { getTrigger, type Trigger, type TriggerType } from './triggers';

const defaultActionTitle: LocalizedText = { ca: 'Aplicar', en: 'Apply' };

export const capabilityTypes = ['indication', 'action', 'secret', 'reaction', 'constant'] as const;

export type CapabilityType = (typeof capabilityTypes)[number];

export interface CapabilityCostFields {
	cost?: ResourceSetProps;
}

export interface CapabilityEffectsFields {
	effects: LocalizedText;
}

export type ConcreteCapabilityData = CapabilityCostFields &
	CapabilityEffectsFields & {
		restrictions?: LocalizedText;
	};

export interface ReactionData extends ConcreteCapabilityData {
	trigger: TriggerType;
}

export interface BaseActionData extends ConcreteCapabilityData {
	title?: LocalizedText;
}

export interface ConstantData extends CapabilityEffectsFields {
	title: LocalizedText;
}

export type IndicationSpec = { type: 'indication' } & BaseActionData;
export type ActionSpec = { type: 'action' } & BaseActionData;
export type SecretSpec = { type: 'secret' } & BaseActionData;
export type ReactionSpec = { type: 'reaction' } & ReactionData;
export type ConstantSpec = { type: 'constant' } & ConstantData;
export type CapabilitySpec = IndicationSpec | ActionSpec | SecretSpec | ReactionSpec | ConstantSpec;

export type Capability = Indication | Action | Secret | Reaction | Constant;

export function buildCapability(spec: IndicationSpec, locale: Locale): Indication;
export function buildCapability(spec: ActionSpec, locale: Locale): Action;
export function buildCapability(spec: SecretSpec, locale: Locale): Secret;
export function buildCapability(spec: ReactionSpec, locale: Locale): Reaction;
export function buildCapability(spec: ConstantSpec, locale: Locale): Constant;
export function buildCapability(spec: CapabilitySpec, locale: Locale): Capability;
export function buildCapability(spec: CapabilitySpec, locale: Locale): Capability {
	switch (spec.type) {
		case 'indication':
			return new Indication(spec, locale);
		case 'action':
			return new Action(spec, locale);
		case 'secret':
			return new Secret(spec, locale);
		case 'reaction':
			return new Reaction(spec, locale);
		case 'constant':
			return new Constant(spec, locale);
		default:
			assertNever(spec, 'Unknown capability type');
	}
}

export abstract class BaseCapability {
	abstract readonly type: CapabilityType;
}

export abstract class ConcreteCapability extends BaseCapability {
	readonly cost: ResourceSet;
	readonly effects: string;
	readonly restrictions?: string;

	constructor({ cost, effects, restrictions }: ConcreteCapabilityData, locale: Locale) {
		super();
		this.cost = new ResourceSet(cost ?? {});
		this.effects = translate(effects, locale);
		this.restrictions = restrictions ? translate(restrictions, locale) : undefined;
	}
}

export abstract class BaseAction extends ConcreteCapability {
	readonly title: string;

	constructor({ title, ...base }: BaseActionData, locale: Locale) {
		super(base, locale);
		this.title = translate(title ?? defaultActionTitle, locale);
	}
}

export class Indication extends BaseAction {
	override readonly type = 'indication';
}

export class Action extends BaseAction {
	override readonly type = 'action';
}

export class Secret extends BaseAction {
	override readonly type = 'secret';
}

export class Reaction extends ConcreteCapability {
	readonly trigger: Trigger;

	constructor({ trigger, ...base }: ReactionData, locale: Locale) {
		super(base, locale);
		this.trigger = getTrigger(trigger, locale);
	}

	override readonly type = 'reaction';
}

export class Constant extends BaseCapability {
	readonly title: string;
	readonly effects: string;

	constructor({ title, effects }: ConstantData, locale: Locale) {
		super();
		this.title = translate(title, locale);
		this.effects = translate(effects, locale);
	}

	override readonly type = 'constant';
}
