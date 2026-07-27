import type { StateId } from '../core/types';
import type { PetState, StateFactory } from './state';

export class StateRegistry {
    private readonly factories = new Map<StateId, StateFactory>();

    register(id: StateId, factory: StateFactory): this {
        if (this.factories.has(id)) throw new Error(`State already registered: ${id}`);
        this.factories.set(id, factory);
        return this;
    }

    create(id: StateId): PetState {
        const factory = this.factories.get(id);
        if (!factory) throw new Error(`State is not registered: ${id}`);
        const state = factory();
        if (state.id !== id) {
            throw new Error(`State factory mismatch: requested ${id}, created ${state.id}`);
        }
        return state;
    }

    has(id: StateId): boolean {
        return this.factories.has(id);
    }

    ids(): readonly StateId[] {
        return [...this.factories.keys()];
    }
}
