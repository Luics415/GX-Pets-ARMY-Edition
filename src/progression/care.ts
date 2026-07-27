export type CareActionId = 'feed' | 'pet' | 'rest';

export interface PetCareEntry {
    petId: string;
    happiness: number;
    energy: number;
    affection: number;
    updatedAt: number;
    cooldowns: Partial<Record<CareActionId, number>>;
}

export interface PetCareSnapshot {
    version: 1;
    pets: readonly PetCareEntry[];
}

export interface CareActionResult {
    action: CareActionId;
    applied: boolean;
    availableAt: number;
    entry: PetCareEntry;
}

const ACTIONS: Readonly<Record<CareActionId, {
    cooldownMs: number;
    happiness: number;
    energy: number;
    affection: number;
}>> = Object.freeze({
    feed: { cooldownMs: 45_000, happiness: 12, energy: 18, affection: 3 },
    pet: { cooldownMs: 20_000, happiness: 14, energy: 0, affection: 12 },
    rest: { cooldownMs: 90_000, happiness: 5, energy: 32, affection: 2 },
});

export class PetCareSystem {
    private readonly entries = new Map<string, PetCareEntry>();

    constructor(snapshot?: PetCareSnapshot) {
        for (const entry of snapshot?.pets ?? []) {
            if (!entry.petId.trim()) continue;
            this.entries.set(entry.petId, normalizeEntry(entry));
        }
    }

    get(petId: string, now = Date.now()): PetCareEntry {
        const existing = this.entries.get(petId) ?? createEntry(petId, now);
        const updated = applyDecay(existing, now);
        this.entries.set(petId, updated);
        return cloneEntry(updated);
    }

    perform(petId: string, action: CareActionId, now = Date.now()): CareActionResult {
        const definition = ACTIONS[action];
        const entry = this.get(petId, now);
        const availableAt = entry.cooldowns[action] ?? 0;
        if (now < availableAt) {
            return { action, applied: false, availableAt, entry };
        }
        const nextAvailableAt = now + definition.cooldownMs;
        const updated: PetCareEntry = {
            ...entry,
            happiness: clampMeter(entry.happiness + definition.happiness),
            energy: clampMeter(entry.energy + definition.energy),
            affection: clampMeter(entry.affection + definition.affection),
            updatedAt: now,
            cooldowns: { ...entry.cooldowns, [action]: nextAvailableAt },
        };
        this.entries.set(petId, updated);
        return { action, applied: true, availableAt: nextAvailableAt, entry: cloneEntry(updated) };
    }

    remove(petId: string): boolean {
        return this.entries.delete(petId);
    }

    snapshot(now = Date.now()): PetCareSnapshot {
        const pets = [...this.entries.keys()].map((petId) => this.get(petId, now));
        return { version: 1, pets };
    }
}

function createEntry(petId: string, now: number): PetCareEntry {
    if (!petId.trim()) throw new Error('Pet id cannot be empty.');
    return {
        petId,
        happiness: 72,
        energy: 78,
        affection: 50,
        updatedAt: now,
        cooldowns: {},
    };
}

function normalizeEntry(entry: PetCareEntry): PetCareEntry {
    return {
        petId: entry.petId,
        happiness: clampMeter(entry.happiness),
        energy: clampMeter(entry.energy),
        affection: clampMeter(entry.affection),
        updatedAt: Number.isFinite(entry.updatedAt) ? entry.updatedAt : Date.now(),
        cooldowns: { ...entry.cooldowns },
    };
}

function applyDecay(entry: PetCareEntry, now: number): PetCareEntry {
    if (!Number.isFinite(now) || now <= entry.updatedAt) return cloneEntry(entry);
    const elapsedMinutes = Math.min(7 * 24 * 60, (now - entry.updatedAt) / 60_000);
    return {
        ...entry,
        happiness: clampMeter(entry.happiness - elapsedMinutes / 28),
        energy: clampMeter(entry.energy - elapsedMinutes / 20),
        affection: clampMeter(entry.affection - elapsedMinutes / 75),
        updatedAt: now,
        cooldowns: { ...entry.cooldowns },
    };
}

function clampMeter(value: number): number {
    if (!Number.isFinite(value)) return 0;
    return Math.round(Math.max(0, Math.min(100, value)) * 10) / 10;
}

function cloneEntry(entry: PetCareEntry): PetCareEntry {
    return { ...entry, cooldowns: { ...entry.cooldowns } };
}
