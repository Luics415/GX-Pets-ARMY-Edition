import type { AchievementProgress, PlayerProfile } from './profile';

export interface AchievementDefinition {
    id: string;
    name: string;
    description: string;
    target: number;
    rewardCoins: number;
    icon?: string;
}

export interface AchievementUpdateResult {
    definition: AchievementDefinition;
    progress: AchievementProgress;
    unlocked: boolean;
    rewardCoins: number;
}

export class AchievementCatalog {
    private readonly definitions = new Map<string, AchievementDefinition>();

    constructor(definitions: readonly AchievementDefinition[] = []) {
        for (const definition of definitions) this.register(definition);
    }

    register(definition: AchievementDefinition): void {
        if (!definition.id.trim()) throw new Error('Achievement id cannot be empty.');
        if (this.definitions.has(definition.id)) {
            throw new Error(`Achievement already exists: ${definition.id}`);
        }
        if (!Number.isInteger(definition.target) || definition.target <= 0) {
            throw new RangeError(`Achievement target must be a positive integer: ${definition.target}`);
        }
        if (!Number.isInteger(definition.rewardCoins) || definition.rewardCoins < 0) {
            throw new RangeError(`Achievement reward must be a non-negative integer: ${definition.rewardCoins}`);
        }
        this.definitions.set(definition.id, Object.freeze({ ...definition }));
    }

    get(id: string): AchievementDefinition {
        const definition = this.definitions.get(id);
        if (!definition) throw new Error(`Unknown achievement: ${id}`);
        return definition;
    }

    list(): readonly AchievementDefinition[] {
        return [...this.definitions.values()];
    }

    advance(profile: PlayerProfile, id: string, amount = 1): AchievementUpdateResult {
        if (!Number.isFinite(amount) || amount < 0) {
            throw new RangeError(`Achievement advance must be non-negative: ${amount}`);
        }
        const definition = this.get(id);
        const previous = profile.snapshot().achievements.find((entry) => entry.id === id);
        const progress = profile.updateAchievement(id, amount, definition.target);
        const unlocked = previous?.unlockedAt === undefined && progress.unlockedAt !== undefined;
        const rewardCoins = unlocked ? definition.rewardCoins : 0;
        if (rewardCoins > 0) profile.earn(rewardCoins);
        return { definition, progress, unlocked, rewardCoins };
    }
}
