export type CosmeticSlot = 'skin' | 'hat' | 'hand';

export interface AchievementProgress {
    id: string;
    current: number;
    target: number;
    unlockedAt?: string;
}

export interface PlayerProfileSnapshot {
    version: 1;
    coins: number;
    ownedItems: readonly string[];
    achievements: readonly AchievementProgress[];
}

export class PlayerProfile {
    private _coins: number;
    private readonly ownedItems = new Set<string>();
    private readonly achievements = new Map<string, AchievementProgress>();

    constructor(snapshot?: PlayerProfileSnapshot) {
        this._coins = snapshot?.coins ?? 0;
        for (const item of snapshot?.ownedItems ?? []) this.ownedItems.add(item);
        for (const achievement of snapshot?.achievements ?? []) {
            this.achievements.set(achievement.id, { ...achievement });
        }
    }

    get coins(): number {
        return this._coins;
    }

    owns(itemId: string): boolean {
        return this.ownedItems.has(itemId);
    }

    earn(amount: number): void {
        validateCoinAmount(amount);
        this._coins += amount;
    }

    spend(amount: number): boolean {
        validateCoinAmount(amount);
        if (this._coins < amount) return false;
        this._coins -= amount;
        return true;
    }

    grantItem(itemId: string): void {
        if (!itemId.trim()) throw new Error('Item id cannot be empty.');
        this.ownedItems.add(itemId);
    }

    updateAchievement(id: string, amount: number, target: number): AchievementProgress {
        if (!id.trim()) throw new Error('Achievement id cannot be empty.');
        if (!Number.isFinite(amount) || amount < 0) throw new RangeError('Achievement amount must be non-negative.');
        if (!Number.isFinite(target) || target <= 0) throw new RangeError('Achievement target must be positive.');
        const existing = this.achievements.get(id) ?? { id, current: 0, target };
        const current = Math.min(target, existing.current + amount);
        const unlockedAt = existing.unlockedAt ?? (current >= target ? new Date().toISOString() : undefined);
        const updated: AchievementProgress = unlockedAt
            ? { id, current, target, unlockedAt }
            : { id, current, target };
        this.achievements.set(id, updated);
        return { ...updated };
    }

    snapshot(): PlayerProfileSnapshot {
        return {
            version: 1,
            coins: this._coins,
            ownedItems: [...this.ownedItems],
            achievements: [...this.achievements.values()].map((achievement) => ({ ...achievement })),
        };
    }
}

function validateCoinAmount(amount: number): void {
    if (!Number.isInteger(amount) || amount < 0) {
        throw new RangeError(`Coin amount must be a non-negative integer: ${amount}`);
    }
}
