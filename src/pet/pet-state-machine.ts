import { BehaviorGraph, type BehaviorContext } from '../behavior/behavior-graph';
import type { EventBus } from '../core/event-bus';
import type { RandomSource } from '../core/random';
import { HorizontalDirection, type StateId } from '../core/types';
import type { EngineEvents } from '../engine/events';
import type { World } from '../engine/world';
import type { Pet } from './pet';
import type { PetState, StateEnvironment } from './state';
import { StateRegistry } from './state-registry';

interface HeldState {
    id: StateId;
    state: PetState;
}

export class PetStateMachine {
    private current: PetState;
    private held: HeldState | undefined;
    private facing = HorizontalDirection.Right;

    constructor(
        private readonly pet: Pet,
        private readonly behavior: BehaviorGraph,
        private readonly registry: StateRegistry,
        private readonly random: RandomSource,
        private readonly events: EventBus<EngineEvents>,
        startingState = behavior.startingState,
    ) {
        this.current = registry.create(startingState);
    }

    get stateId(): StateId {
        return this.current.id;
    }

    /** State safe to persist when a temporary interaction is active. */
    get persistentStateId(): StateId {
        return this.held?.id ?? this.current.id;
    }

    get animation(): string {
        return this.current.animation;
    }

    get direction(): HorizontalDirection {
        if (this.current.direction !== HorizontalDirection.Natural) {
            this.facing = this.current.direction;
        }
        return this.facing;
    }

    update(world: World, deltaMs: number): void {
        const environment: StateEnvironment = {
            world,
            random: this.random,
            events: this.events,
        };
        const result = this.current.update(this.pet, environment, deltaMs);
        if (result.status === 'continue') return;

        if (result.status === 'complete' && this.held) {
            const oldState = this.current.id;
            this.current.exit?.(this.pet, environment);
            this.current = this.held.state;
            const restoredId = this.held.id;
            this.held = undefined;
            this.events.emit('petStateChanged', {
                pet: this.pet,
                from: oldState,
                to: restoredId,
            });
            return;
        }

        const chooseFrom = result.chooseFrom ?? this.current.id;
        const next = this.behavior.chooseNext(
            chooseFrom,
            this.createBehaviorContext(world),
            this.random,
        );
        this.transitionTo(next, environment);
    }

    transitionTo(stateId: StateId, environment?: StateEnvironment, clearHeld = false): void {
        const from = this.current.id;
        if (clearHeld) this.held = undefined;
        if (environment) this.current.exit?.(this.pet, environment);
        this.current = this.registry.create(stateId);
        if (environment) this.current.enter?.(this.pet, environment);
        this.events.emit('petStateChanged', { pet: this.pet, from, to: stateId });
    }

    triggerTemporary(stateId: StateId, world: World, replaceCurrent = false): boolean {
        if (this.current.id === stateId) return true;
        if (this.held && !replaceCurrent) return false;
        const environment: StateEnvironment = {
            world,
            random: this.random,
            events: this.events,
        };
        if (!this.held) this.held = { id: this.current.id, state: this.current };
        this.transitionTo(stateId, environment);
        return true;
    }

    recover(stateId: StateId, world: World): void {
        const environment: StateEnvironment = {
            world,
            random: this.random,
            events: this.events,
        };
        this.held = undefined;
        this.transitionTo(stateId, environment);
    }

    private createBehaviorContext(world: World): BehaviorContext {
        return {
            hour: world.hour,
            hasActiveBall: Boolean(world.ball && world.ball.visible && !world.ball.paused),
        };
    }
}
