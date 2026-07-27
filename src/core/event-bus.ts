export type EventMap = Record<string, unknown>;
export type EventHandler<T> = (event: T) => void;

export class EventBus<TEvents extends EventMap> {
    private readonly handlers = new Map<keyof TEvents, Set<EventHandler<unknown>>>();

    on<TKey extends keyof TEvents>(type: TKey, handler: EventHandler<TEvents[TKey]>): () => void {
        const set = this.handlers.get(type) ?? new Set<EventHandler<unknown>>();
        set.add(handler as EventHandler<unknown>);
        this.handlers.set(type, set);
        return () => this.off(type, handler);
    }

    off<TKey extends keyof TEvents>(type: TKey, handler: EventHandler<TEvents[TKey]>): void {
        const set = this.handlers.get(type);
        set?.delete(handler as EventHandler<unknown>);
        if (set?.size === 0) {
            this.handlers.delete(type);
        }
    }

    emit<TKey extends keyof TEvents>(type: TKey, event: TEvents[TKey]): void {
        const set = this.handlers.get(type);
        if (!set) return;
        for (const handler of [...set]) {
            handler(event);
        }
    }

    clear(): void {
        this.handlers.clear();
    }
}
