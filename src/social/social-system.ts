export type SocialInteractionId = 'greet' | 'play' | 'walk' | 'nap';

export interface PetBondEntry {
    firstPetId: string;
    secondPetId: string;
    points: number;
    interactions: number;
    lastInteractionAt: number;
    lastType?: SocialInteractionId;
}

export interface PetSocialSnapshot {
    version: 1;
    bonds: readonly PetBondEntry[];
}

export interface SocialInteractionResult {
    type: SocialInteractionId;
    bond: PetBondEntry;
    level: number;
}

const INTERACTION_POINTS: Readonly<Record<SocialInteractionId, number>> = Object.freeze({
    greet: 2,
    play: 4,
    walk: 3,
    nap: 3,
});

export class PetSocialSystem {
    private readonly bonds = new Map<string, PetBondEntry>();

    constructor(snapshot?: PetSocialSnapshot, private readonly cooldownMs = 35_000) {
        for (const bond of snapshot?.bonds ?? []) {
            if (!bond.firstPetId?.trim() || !bond.secondPetId?.trim() || bond.firstPetId === bond.secondPetId) continue;
            const [firstPetId, secondPetId] = orderedPair(bond.firstPetId, bond.secondPetId);
            this.bonds.set(pairKey(firstPetId, secondPetId), {
                firstPetId,
                secondPetId,
                points: finiteCount(bond.points),
                interactions: finiteCount(bond.interactions),
                lastInteractionAt: finiteTimestamp(bond.lastInteractionAt),
                ...(bond.lastType ? { lastType: bond.lastType } : {}),
            });
        }
    }

    canInteract(firstPetId: string, secondPetId: string, now = Date.now()): boolean {
        if (!firstPetId.trim() || !secondPetId.trim() || firstPetId === secondPetId) return false;
        const bond = this.bonds.get(pairKey(...orderedPair(firstPetId, secondPetId)));
        return !bond || now - bond.lastInteractionAt >= this.cooldownMs;
    }

    interact(
        firstPetId: string,
        secondPetId: string,
        type: SocialInteractionId,
        now = Date.now(),
    ): SocialInteractionResult | undefined {
        if (!this.canInteract(firstPetId, secondPetId, now)) return undefined;
        const [first, second] = orderedPair(firstPetId, secondPetId);
        const key = pairKey(first, second);
        const existing = this.bonds.get(key);
        const updated: PetBondEntry = {
            firstPetId: first,
            secondPetId: second,
            points: (existing?.points ?? 0) + INTERACTION_POINTS[type],
            interactions: (existing?.interactions ?? 0) + 1,
            lastInteractionAt: finiteTimestamp(now),
            lastType: type,
        };
        this.bonds.set(key, updated);
        return { type, bond: { ...updated }, level: bondLevel(updated.points) };
    }

    getBond(firstPetId: string, secondPetId: string): PetBondEntry | undefined {
        const bond = this.bonds.get(pairKey(...orderedPair(firstPetId, secondPetId)));
        return bond ? { ...bond } : undefined;
    }

    strongestFor(petId: string): PetBondEntry | undefined {
        const bond = [...this.bonds.values()]
            .filter((entry) => entry.firstPetId === petId || entry.secondPetId === petId)
            .sort((a, b) => b.points - a.points || b.interactions - a.interactions)[0];
        return bond ? { ...bond } : undefined;
    }

    removePet(petId: string): number {
        let removed = 0;
        for (const [key, bond] of this.bonds) {
            if (bond.firstPetId === petId || bond.secondPetId === petId) {
                this.bonds.delete(key);
                removed += 1;
            }
        }
        return removed;
    }

    snapshot(): PetSocialSnapshot {
        return { version: 1, bonds: [...this.bonds.values()].map((bond) => ({ ...bond })) };
    }
}

export function bondLevel(points: number): number {
    return Math.max(1, Math.min(10, 1 + Math.floor(Math.max(0, points) / 12)));
}

function orderedPair(first: string, second: string): [string, string] {
    return first.localeCompare(second) <= 0 ? [first, second] : [second, first];
}

function pairKey(first: string, second: string): string {
    return `${first}\u0000${second}`;
}

function finiteCount(value: number): number {
    return Number.isFinite(value) ? Math.max(0, Math.floor(value)) : 0;
}

function finiteTimestamp(value: number): number {
    return Number.isFinite(value) && value >= 0 ? value : 0;
}
