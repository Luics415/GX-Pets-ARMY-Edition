import type { LegacySequenceTree } from '../behavior/behavior-graph';
import type { PetColor, SpeciesId, StateId } from '../core/types';

export interface MovementProfile {
    /** Legacy pixels moved per 100 ms before per-pet randomization. */
    baseSpeed: number;
    speedMultiplier?: number;
    climbSpeed?: number;
    fallSpeed?: number;
    climbHeight?: number;
    adaptiveClimbHeight?: boolean;
}

export interface SpeciesDefinition {
    id: SpeciesId;
    emoji: string;
    defaultGreeting: string;
    colors: readonly PetColor[];
    names: readonly string[];
    movement: MovementProfile;
    legacyBehavior: LegacySequenceTree;
    assetDirectory?: string;
    startingAnimation?: string;
    temporarySwipeState?: StateId;
}

export class SpeciesCatalog {
    private readonly definitions = new Map<SpeciesId, SpeciesDefinition>();

    constructor(definitions: readonly SpeciesDefinition[] = []) {
        for (const definition of definitions) this.register(definition);
    }

    register(definition: SpeciesDefinition): void {
        if (this.definitions.has(definition.id)) {
            throw new Error(`Species already registered: ${definition.id}`);
        }
        if (definition.colors.length === 0) {
            throw new Error(`Species has no colors: ${definition.id}`);
        }
        this.definitions.set(definition.id, Object.freeze({ ...definition }));
    }

    get(id: SpeciesId): SpeciesDefinition {
        const definition = this.definitions.get(id);
        if (!definition) throw new Error(`Unknown species: ${id}`);
        return definition;
    }

    has(id: SpeciesId): boolean {
        return this.definitions.has(id);
    }

    list(): readonly SpeciesDefinition[] {
        return [...this.definitions.values()];
    }
}
