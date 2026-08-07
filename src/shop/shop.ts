import type { CosmeticSlot, PlayerProfile } from '../progression/profile';

export type ShopSlot = CosmeticSlot | 'toy' | 'scene' | 'effect' | 'music';

export interface ShopItem {
    id: string;
    name: string;
    price: number;
    slot: ShopSlot;
    speciesIds?: readonly string[];
    assetKey: string;
}

export class ShopCatalog {
    private readonly items = new Map<string, ShopItem>();

    constructor(items: readonly ShopItem[] = []) {
        for (const item of items) this.register(item);
    }

    register(item: ShopItem): void {
        if (this.items.has(item.id)) throw new Error(`Shop item already exists: ${item.id}`);
        if (!Number.isInteger(item.price) || item.price < 0) throw new RangeError(`Invalid item price: ${item.price}`);
        this.items.set(item.id, Object.freeze({ ...item }));
    }

    get(id: string): ShopItem {
        const item = this.items.get(id);
        if (!item) throw new Error(`Unknown shop item: ${id}`);
        return item;
    }

    list(): readonly ShopItem[] {
        return [...this.items.values()];
    }

    purchase(profile: PlayerProfile, itemId: string): boolean {
        const item = this.get(itemId);
        if (profile.owns(itemId)) return true;
        if (!profile.spend(item.price)) return false;
        profile.grantItem(itemId);
        return true;
    }
}
