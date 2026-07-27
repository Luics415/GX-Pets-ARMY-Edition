import type { EngineSnapshot } from '../core/types';

export interface SnapshotStorage {
    load(): Promise<EngineSnapshot | undefined>;
    save(snapshot: EngineSnapshot): Promise<void>;
    clear(): Promise<void>;
}

export class JsonStorageAdapter implements SnapshotStorage {
    constructor(
        private readonly read: () => Promise<string | undefined>,
        private readonly write: (value: string | undefined) => Promise<void>,
    ) {}

    async load(): Promise<EngineSnapshot | undefined> {
        const value = await this.read();
        if (!value) return undefined;
        const parsed: unknown = JSON.parse(value);
        if (!isEngineSnapshot(parsed)) throw new Error('Stored GX Pets snapshot is invalid.');
        return parsed;
    }

    save(snapshot: EngineSnapshot): Promise<void> {
        return this.write(JSON.stringify(snapshot));
    }

    clear(): Promise<void> {
        return this.write(undefined);
    }
}

function isEngineSnapshot(value: unknown): value is EngineSnapshot {
    if (!value || typeof value !== 'object') return false;
    const candidate = value as { version?: unknown; pets?: unknown };
    return candidate.version === 1 && Array.isArray(candidate.pets);
}
