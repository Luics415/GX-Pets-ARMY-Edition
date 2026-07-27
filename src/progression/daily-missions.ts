export type DailyMissionEvent = 'hello' | 'ball' | 'target' | 'care' | 'friend' | 'social' | 'rest' | 'toy' | 'accessory';

export interface DailyMissionDefinition {
    id: string;
    name: string;
    description: string;
    event: DailyMissionEvent;
    target: number;
    rewardCoins: number;
    icon?: string;
}

export interface DailyMissionProgress {
    id: string;
    current: number;
    target: number;
    completedAt?: string;
    claimedAt?: string;
}

export interface DailyMissionSnapshot {
    version: 1;
    dateKey: string;
    missions: readonly DailyMissionProgress[];
    bonusClaimedAt?: string;
}

export interface DailyMissionUpdate {
    definition: DailyMissionDefinition;
    progress: DailyMissionProgress;
    completed: boolean;
}

export class DailyMissionTracker {
    private dateKey: string;
    private readonly definitions = new Map<string, DailyMissionDefinition>();
    private progress = new Map<string, DailyMissionProgress>();
    private bonusClaimedAt: string | undefined;

    constructor(
        definitions: readonly DailyMissionDefinition[],
        dateKey: string,
        snapshot?: DailyMissionSnapshot,
        private readonly dailyCount = 3,
    ) {
        if (!dateKey.trim()) throw new Error('Daily mission date key cannot be empty.');
        for (const definition of definitions) {
            validateDefinition(definition);
            if (this.definitions.has(definition.id)) throw new Error(`Daily mission already exists: ${definition.id}`);
            this.definitions.set(definition.id, Object.freeze({ ...definition }));
        }
        this.dateKey = dateKey;
        if (snapshot?.version === 1 && snapshot.dateKey === dateKey) {
            this.bonusClaimedAt = snapshot.bonusClaimedAt;
            for (const entry of snapshot.missions) {
                const definition = this.definitions.get(entry.id);
                if (!definition) continue;
                this.progress.set(entry.id, normalizeProgress(entry, definition));
            }
        }
        this.ensureDailySelection();
    }

    ensureDate(dateKey: string): boolean {
        if (!dateKey.trim()) throw new Error('Daily mission date key cannot be empty.');
        if (dateKey === this.dateKey) return false;
        this.dateKey = dateKey;
        this.progress.clear();
        this.bonusClaimedAt = undefined;
        this.ensureDailySelection();
        return true;
    }

    list(): readonly { definition: DailyMissionDefinition; progress: DailyMissionProgress }[] {
        return [...this.progress.values()].map((progress) => ({
            definition: this.getDefinition(progress.id),
            progress: { ...progress },
        }));
    }

    advance(event: DailyMissionEvent, amount = 1, now = new Date()): readonly DailyMissionUpdate[] {
        if (!Number.isFinite(amount) || amount < 0) throw new RangeError('Daily mission amount must be non-negative.');
        const updates: DailyMissionUpdate[] = [];
        for (const progress of this.progress.values()) {
            const definition = this.getDefinition(progress.id);
            if (definition.event !== event || progress.completedAt) continue;
            const current = Math.min(definition.target, progress.current + amount);
            const completedAt = current >= definition.target ? now.toISOString() : undefined;
            const updated: DailyMissionProgress = completedAt
                ? { ...progress, current, completedAt }
                : { ...progress, current };
            this.progress.set(progress.id, updated);
            updates.push({ definition, progress: { ...updated }, completed: Boolean(completedAt) });
        }
        return updates;
    }

    claim(id: string, now = new Date()): number {
        const definition = this.getDefinition(id);
        const progress = this.progress.get(id);
        if (!progress?.completedAt || progress.claimedAt) return 0;
        this.progress.set(id, { ...progress, claimedAt: now.toISOString() });
        return definition.rewardCoins;
    }

    claimAll(now = new Date()): number {
        let reward = 0;
        for (const id of this.progress.keys()) reward += this.claim(id, now);
        return reward;
    }

    isDailySetComplete(): boolean {
        return this.progress.size > 0 && [...this.progress.values()].every((entry) => Boolean(entry.completedAt));
    }

    isBonusClaimed(): boolean {
        return Boolean(this.bonusClaimedAt);
    }

    claimCompletionBonus(rewardCoins: number, now = new Date()): number {
        if (!Number.isInteger(rewardCoins) || rewardCoins < 0) {
            throw new RangeError('Daily completion bonus must be a non-negative integer.');
        }
        if (!this.isDailySetComplete() || this.bonusClaimedAt) return 0;
        this.bonusClaimedAt = now.toISOString();
        return rewardCoins;
    }

    snapshot(): DailyMissionSnapshot {
        return {
            version: 1,
            dateKey: this.dateKey,
            missions: [...this.progress.values()].map((entry) => ({ ...entry })),
            ...(this.bonusClaimedAt ? { bonusClaimedAt: this.bonusClaimedAt } : {}),
        };
    }

    private ensureDailySelection(): void {
        if (this.progress.size > 0 || this.definitions.size === 0) return;
        const definitions = [...this.definitions.values()];
        const count = Math.max(1, Math.min(this.dailyCount, definitions.length));
        const start = hashDate(this.dateKey) % definitions.length;
        for (let offset = 0; offset < count; offset += 1) {
            const definition = definitions[(start + offset) % definitions.length]!;
            this.progress.set(definition.id, { id: definition.id, current: 0, target: definition.target });
        }
    }

    private getDefinition(id: string): DailyMissionDefinition {
        const definition = this.definitions.get(id);
        if (!definition) throw new Error(`Unknown daily mission: ${id}`);
        return definition;
    }
}

function validateDefinition(definition: DailyMissionDefinition): void {
    if (!definition.id.trim()) throw new Error('Daily mission id cannot be empty.');
    if (!Number.isInteger(definition.target) || definition.target <= 0) throw new RangeError('Daily mission target must be positive.');
    if (!Number.isInteger(definition.rewardCoins) || definition.rewardCoins < 0) throw new RangeError('Daily mission reward must be non-negative.');
}

function normalizeProgress(entry: DailyMissionProgress, definition: DailyMissionDefinition): DailyMissionProgress {
    const current = Math.max(0, Math.min(definition.target, Number(entry.current) || 0));
    return {
        id: definition.id,
        current,
        target: definition.target,
        ...(entry.completedAt ? { completedAt: entry.completedAt } : {}),
        ...(entry.claimedAt ? { claimedAt: entry.claimedAt } : {}),
    };
}

function hashDate(value: string): number {
    let hash = 2166136261;
    for (const char of value) {
        hash ^= char.charCodeAt(0);
        hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
}
