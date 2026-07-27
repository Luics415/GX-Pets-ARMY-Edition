export type PetPersonalityId =
    | 'playful'
    | 'sleepy'
    | 'curious'
    | 'affectionate'
    | 'independent'
    | 'energetic';

export type PetProfileEvent =
    | 'hello'
    | 'ball'
    | 'target'
    | 'care'
    | 'rest'
    | 'social'
    | 'toy'
    | 'cosmetic';

export interface PetStatistics {
    hellos: number;
    ballsCaught: number;
    targetsCaught: number;
    careActions: number;
    restActions: number;
    socialInteractions: number;
    toysUsed: number;
    cosmeticsEquipped: number;
    friendshipPoints: number;
}

export interface PetProfileEntry {
    petId: string;
    personality: PetPersonalityId;
    createdAt: number;
    lastActiveAt: number;
    statistics: PetStatistics;
    toyUseCounts: Record<string, number>;
    cosmeticUseCounts: Record<string, number>;
}

export interface PetProfileSnapshot {
    version: 1;
    pets: readonly PetProfileEntry[];
}

export interface PetProfileSummary extends PetProfileEntry {
    favoriteToy?: string;
    favoriteCosmetic?: string;
    daysTogether: number;
    friendshipLevel: number;
}

const PERSONALITIES: readonly PetPersonalityId[] = Object.freeze([
    'playful',
    'sleepy',
    'curious',
    'affectionate',
    'independent',
    'energetic',
]);

const EMPTY_STATS: PetStatistics = Object.freeze({
    hellos: 0,
    ballsCaught: 0,
    targetsCaught: 0,
    careActions: 0,
    restActions: 0,
    socialInteractions: 0,
    toysUsed: 0,
    cosmeticsEquipped: 0,
    friendshipPoints: 0,
});

export class PetProfileSystem {
    private readonly entries = new Map<string, PetProfileEntry>();

    constructor(snapshot?: PetProfileSnapshot) {
        for (const entry of snapshot?.pets ?? []) {
            if (!entry.petId?.trim()) continue;
            this.entries.set(entry.petId, normalizeEntry(entry));
        }
    }

    ensure(petId: string, seed = petId, now = Date.now()): PetProfileEntry {
        if (!petId.trim()) throw new Error('Pet id cannot be empty.');
        const existing = this.entries.get(petId);
        if (existing) return cloneEntry(existing);
        const created: PetProfileEntry = {
            petId,
            personality: personalityFromSeed(seed),
            createdAt: finiteTimestamp(now),
            lastActiveAt: finiteTimestamp(now),
            statistics: { ...EMPTY_STATS },
            toyUseCounts: {},
            cosmeticUseCounts: {},
        };
        this.entries.set(petId, created);
        return cloneEntry(created);
    }

    get(petId: string, now = Date.now()): PetProfileSummary {
        const entry = this.entries.get(petId) ?? this.ensure(petId, petId, now);
        return summarize(entry, now);
    }

    setPersonality(petId: string, personality: PetPersonalityId, now = Date.now()): PetProfileEntry {
        if (!PERSONALITIES.includes(personality)) throw new Error(`Unknown pet personality: ${personality}`);
        const entry = this.entries.get(petId) ?? this.ensure(petId, petId, now);
        const updated = { ...entry, personality, lastActiveAt: finiteTimestamp(now) };
        this.entries.set(petId, updated);
        return cloneEntry(updated);
    }

    rerollPersonality(petId: string, entropy = `${petId}:${Date.now()}`, now = Date.now()): PetProfileEntry {
        const entry = this.entries.get(petId) ?? this.ensure(petId, petId, now);
        const alternatives = PERSONALITIES.filter((personality) => personality !== entry.personality);
        const personality = alternatives[hashText(entropy) % alternatives.length]!;
        return this.setPersonality(petId, personality, now);
    }

    record(petId: string, event: PetProfileEvent, detail?: string, now = Date.now()): PetProfileSummary {
        const entry = this.entries.get(petId) ?? this.ensure(petId, petId, now);
        const statistics = { ...entry.statistics };
        const toyUseCounts = { ...entry.toyUseCounts };
        const cosmeticUseCounts = { ...entry.cosmeticUseCounts };
        switch (event) {
            case 'hello':
                statistics.hellos += 1;
                statistics.friendshipPoints += 1;
                break;
            case 'ball':
                statistics.ballsCaught += 1;
                statistics.friendshipPoints += 3;
                if (detail) toyUseCounts[detail] = (toyUseCounts[detail] ?? 0) + 1;
                break;
            case 'target':
                statistics.targetsCaught += 1;
                statistics.friendshipPoints += 1;
                break;
            case 'care':
                statistics.careActions += 1;
                statistics.friendshipPoints += 2;
                break;
            case 'rest':
                statistics.restActions += 1;
                statistics.friendshipPoints += 1;
                break;
            case 'social':
                statistics.socialInteractions += 1;
                statistics.friendshipPoints += 4;
                break;
            case 'toy':
                statistics.toysUsed += 1;
                if (detail) toyUseCounts[detail] = (toyUseCounts[detail] ?? 0) + 1;
                break;
            case 'cosmetic':
                statistics.cosmeticsEquipped += 1;
                if (detail) cosmeticUseCounts[detail] = (cosmeticUseCounts[detail] ?? 0) + 1;
                break;
        }
        const updated: PetProfileEntry = {
            ...entry,
            lastActiveAt: finiteTimestamp(now),
            statistics,
            toyUseCounts,
            cosmeticUseCounts,
        };
        this.entries.set(petId, updated);
        return summarize(updated, now);
    }

    remove(petId: string): boolean {
        return this.entries.delete(petId);
    }

    snapshot(): PetProfileSnapshot {
        return {
            version: 1,
            pets: [...this.entries.values()].map(cloneEntry),
        };
    }

    static personalities(): readonly PetPersonalityId[] {
        return PERSONALITIES;
    }
}

function normalizeEntry(entry: PetProfileEntry): PetProfileEntry {
    const personality = PERSONALITIES.includes(entry.personality)
        ? entry.personality
        : personalityFromSeed(entry.petId);
    return {
        petId: entry.petId,
        personality,
        createdAt: finiteTimestamp(entry.createdAt),
        lastActiveAt: finiteTimestamp(entry.lastActiveAt),
        statistics: {
            hellos: count(entry.statistics?.hellos),
            ballsCaught: count(entry.statistics?.ballsCaught),
            targetsCaught: count(entry.statistics?.targetsCaught),
            careActions: count(entry.statistics?.careActions),
            restActions: count(entry.statistics?.restActions),
            socialInteractions: count(entry.statistics?.socialInteractions),
            toysUsed: count(entry.statistics?.toysUsed),
            cosmeticsEquipped: count(entry.statistics?.cosmeticsEquipped),
            friendshipPoints: count(entry.statistics?.friendshipPoints),
        },
        toyUseCounts: normalizeCounts(entry.toyUseCounts),
        cosmeticUseCounts: normalizeCounts(entry.cosmeticUseCounts),
    };
}

function summarize(entry: PetProfileEntry, now: number): PetProfileSummary {
    const favoriteToy = favoriteKey(entry.toyUseCounts);
    const favoriteCosmetic = favoriteKey(entry.cosmeticUseCounts);
    return {
        ...cloneEntry(entry),
        ...(favoriteToy ? { favoriteToy } : {}),
        ...(favoriteCosmetic ? { favoriteCosmetic } : {}),
        daysTogether: Math.max(1, Math.floor((finiteTimestamp(now) - entry.createdAt) / 86_400_000) + 1),
        friendshipLevel: Math.max(1, Math.min(10, 1 + Math.floor(entry.statistics.friendshipPoints / 25))),
    };
}

function personalityFromSeed(seed: string): PetPersonalityId {
    return PERSONALITIES[hashText(seed) % PERSONALITIES.length]!;
}

function hashText(value: string): number {
    let hash = 2166136261;
    for (const char of value) {
        hash ^= char.charCodeAt(0);
        hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
}

function favoriteKey(counts: Record<string, number>): string | undefined {
    return Object.entries(counts)
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0]?.[0];
}

function cloneEntry(entry: PetProfileEntry): PetProfileEntry {
    return {
        ...entry,
        statistics: { ...entry.statistics },
        toyUseCounts: { ...entry.toyUseCounts },
        cosmeticUseCounts: { ...entry.cosmeticUseCounts },
    };
}

function normalizeCounts(value: Record<string, number> | undefined): Record<string, number> {
    const result: Record<string, number> = {};
    for (const [key, amount] of Object.entries(value ?? {})) {
        if (key.trim()) result[key] = count(amount);
    }
    return result;
}

function count(value: number | undefined): number {
    return Number.isFinite(value) ? Math.max(0, Math.floor(value ?? 0)) : 0;
}

function finiteTimestamp(value: number): number {
    return Number.isFinite(value) && value >= 0 ? value : Date.now();
}
