import type { RandomSource } from '../core/random';
import type { PetColor, SpeciesId } from '../core/types';
import type { Pet } from '../pet/pet';
import type { SpeciesCatalog } from '../pet/species';
import type { SpawnPetOptions } from '../engine/gx-engine';

export interface BreedingRule {
    parentSpecies: readonly [SpeciesId, SpeciesId];
    childSpecies: SpeciesId;
    minimumBond: number;
    cooldownMs: number;
    inheritColor?: boolean;
}

export interface BreedingResult {
    parents: readonly [string, string];
    spawn: SpawnPetOptions;
}

export class BondAndBreedingSystem {
    private readonly bond = new Map<string, number>();
    private readonly lastBirth = new Map<string, number>();

    constructor(
        private readonly catalog: SpeciesCatalog,
        private readonly random: RandomSource,
        private readonly rules: readonly BreedingRule[],
    ) {}

    addBond(firstPetId: string, secondPetId: string, amount: number): number {
        if (!Number.isFinite(amount) || amount < 0) throw new RangeError('Bond amount must be non-negative.');
        const key = pairKey(firstPetId, secondPetId);
        const next = (this.bond.get(key) ?? 0) + amount;
        this.bond.set(key, next);
        return next;
    }

    getBond(firstPetId: string, secondPetId: string): number {
        return this.bond.get(pairKey(firstPetId, secondPetId)) ?? 0;
    }

    tryCreateOffspring(first: Pet, second: Pet, nowMs = Date.now()): BreedingResult | undefined {
        if (first === second) return undefined;
        const rule = this.findRule(first.species.id, second.species.id);
        if (!rule) return undefined;
        const key = pairKey(first.id, second.id);
        if (this.getBond(first.id, second.id) < rule.minimumBond) return undefined;
        const previous = this.lastBirth.get(key) ?? Number.NEGATIVE_INFINITY;
        if (nowMs - previous < rule.cooldownMs) return undefined;

        const definition = this.catalog.get(rule.childSpecies);
        const inherited = rule.inheritColor
            ? this.chooseInheritedColor(definition.colors, first.color, second.color)
            : undefined;
        const color = inherited ?? definition.colors[Math.floor(this.random.next() * definition.colors.length)]!;
        this.lastBirth.set(key, nowMs);
        return {
            parents: [first.id, second.id],
            spawn: {
                speciesId: rule.childSpecies,
                color,
                size: 'nano',
                name: this.chooseName(definition.names, rule.childSpecies),
                x: (first.x + second.x) / 2,
                bottom: Math.max(first.floor, Math.min(first.bottom, second.bottom)),
            },
        };
    }

    private findRule(first: SpeciesId, second: SpeciesId): BreedingRule | undefined {
        return this.rules.find((rule) => {
            const [a, b] = rule.parentSpecies;
            return (a === first && b === second) || (a === second && b === first);
        });
    }

    private chooseInheritedColor(
        allowed: readonly PetColor[],
        first: PetColor,
        second: PetColor,
    ): PetColor | undefined {
        const candidates = [first, second].filter((color) => allowed.includes(color));
        if (candidates.length === 0) return undefined;
        return candidates[Math.floor(this.random.next() * candidates.length)];
    }

    private chooseName(names: readonly string[], speciesId: string): string {
        if (names.length === 0) return `${speciesId}-baby`;
        return names[Math.floor(this.random.next() * names.length)]!;
    }
}

function pairKey(first: string, second: string): string {
    return [first, second].sort().join('::');
}
