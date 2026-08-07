import type { PlayerProfile } from '../progression/profile';

export type CollectionCategory = 'hat' | 'hand' | 'toy' | 'scene' | 'effect' | 'music';

export interface CollectionItemDefinition {
    id: string;
    name: string;
    category: CollectionCategory;
    icon?: string;
    hidden?: boolean;
}

export interface CollectionCategoryProgress {
    category: CollectionCategory;
    owned: number;
    total: number;
    completion: number;
}

export interface CollectionProgress {
    owned: number;
    total: number;
    completion: number;
    categories: readonly CollectionCategoryProgress[];
}

export class CollectionCatalog {
    private readonly definitions = new Map<string, CollectionItemDefinition>();

    constructor(definitions: readonly CollectionItemDefinition[] = []) {
        for (const definition of definitions) this.register(definition);
    }

    register(definition: CollectionItemDefinition): void {
        if (!definition.id.trim()) throw new Error('Collection item id cannot be empty.');
        if (!definition.name.trim()) throw new Error('Collection item name cannot be empty.');
        if (this.definitions.has(definition.id)) throw new Error(`Collection item already exists: ${definition.id}`);
        this.definitions.set(definition.id, Object.freeze({ ...definition }));
    }

    list(category?: CollectionCategory): readonly CollectionItemDefinition[] {
        const values = [...this.definitions.values()].filter((definition) => !definition.hidden);
        return category ? values.filter((definition) => definition.category === category) : values;
    }

    progress(profile: PlayerProfile): CollectionProgress {
        const categories: CollectionCategory[] = ['hat', 'hand', 'toy', 'scene', 'effect', 'music'];
        const categoryProgress = categories.map((category) => {
            const items = this.list(category);
            const owned = items.filter((item) => profile.owns(item.id)).length;
            const total = items.length;
            return {
                category,
                owned,
                total,
                completion: total === 0 ? 1 : owned / total,
            } satisfies CollectionCategoryProgress;
        });
        const owned = categoryProgress.reduce((sum, item) => sum + item.owned, 0);
        const total = categoryProgress.reduce((sum, item) => sum + item.total, 0);
        return {
            owned,
            total,
            completion: total === 0 ? 1 : owned / total,
            categories: categoryProgress,
        };
    }
}
