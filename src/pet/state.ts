import type { RandomSource } from '../core/random';
import type {
    HorizontalDirection,
    StateId,
    StateResult,
} from '../core/types';
import type { EventBus } from '../core/event-bus';
import type { World } from '../engine/world';
import type { EngineEvents } from '../engine/events';
import type { Pet } from './pet';

export interface StateEnvironment {
    readonly world: World;
    readonly random: RandomSource;
    readonly events: EventBus<EngineEvents>;
}

export interface PetState {
    readonly id: StateId;
    readonly animation: string;
    direction: HorizontalDirection;
    enter?(pet: Pet, environment: StateEnvironment): void;
    update(pet: Pet, environment: StateEnvironment, deltaMs: number): StateResult;
    exit?(pet: Pet, environment: StateEnvironment): void;
}

export type StateFactory = () => PetState;
