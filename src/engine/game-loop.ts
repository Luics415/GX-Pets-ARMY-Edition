export interface FrameScheduler {
    request(callback: (timestamp: number) => void): number;
    cancel(handle: number): void;
}

export class BrowserFrameScheduler implements FrameScheduler {
    request(callback: (timestamp: number) => void): number {
        return globalThis.requestAnimationFrame(callback);
    }

    cancel(handle: number): void {
        globalThis.cancelAnimationFrame(handle);
    }
}

export interface GameLoopOptions {
    maxDeltaMs?: number;
    /** Called after a frame update throws. The loop still schedules the next frame. */
    onError?: (error: unknown) => void;
}

/**
 * Small requestAnimationFrame loop with one important guarantee: an exception in
 * one update cannot permanently kill the loop. This is especially useful in a
 * browser sidebar, where animated GIFs can keep moving even after JavaScript's
 * control loop has stopped, making failures difficult to notice.
 */
export class GameLoop {
    private frameHandle: number | undefined;
    private previousTimestamp: number | undefined;
    private started = false;
    private readonly maxDeltaMs: number;
    private readonly onError: ((error: unknown) => void) | undefined;

    constructor(
        private readonly scheduler: FrameScheduler,
        private readonly update: (deltaMs: number) => void,
        options: GameLoopOptions = {},
    ) {
        this.maxDeltaMs = options.maxDeltaMs ?? 250;
        this.onError = options.onError;
    }

    get running(): boolean {
        return this.started;
    }

    start(): void {
        if (this.started) return;
        this.started = true;
        this.previousTimestamp = undefined;
        this.scheduleNext();
    }

    stop(): void {
        this.started = false;
        if (this.frameHandle !== undefined) {
            this.scheduler.cancel(this.frameHandle);
        }
        this.frameHandle = undefined;
        this.previousTimestamp = undefined;
    }

    restart(): void {
        this.stop();
        this.start();
    }

    private scheduleNext(): void {
        if (!this.started) return;
        this.frameHandle = this.scheduler.request(this.onFrame);
    }

    private readonly onFrame = (timestamp: number): void => {
        if (!this.started) return;
        this.frameHandle = undefined;
        const previous = this.previousTimestamp ?? timestamp;
        const deltaMs = Math.min(this.maxDeltaMs, Math.max(0, timestamp - previous));
        this.previousTimestamp = timestamp;
        try {
            this.update(deltaMs);
        } catch (error) {
            this.onError?.(error);
        } finally {
            this.scheduleNext();
        }
    };
}
