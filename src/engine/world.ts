import type { BallSnapshot } from '../core/types';
import { EnvironmentState, type EnvironmentOptions } from '../environment/environment';
import type { BrowserActivitySnapshot, VirtualTarget, VirtualTargetKind } from '../integrations/activity';

export class World {
    width: number;
    height: number;
    floor: number;
    hour: number;
    ball?: BallSnapshot;
    readonly environment: EnvironmentState;
    activity: BrowserActivitySnapshot = {};

    constructor(
        width: number,
        height: number,
        floor = 0,
        hour = new Date().getHours(),
        environmentOptions: EnvironmentOptions = {},
    ) {
        this.validateDimensions(width, height, floor);
        this.width = width;
        this.height = height;
        this.floor = floor;
        this.hour = hour;
        this.environment = new EnvironmentState(environmentOptions);
    }

    resize(width: number, height: number, floor = this.floor): void {
        this.validateDimensions(width, height, floor);
        this.width = width;
        this.height = height;
        this.floor = floor;
    }

    setHour(hour: number): void {
        if (!Number.isFinite(hour) || hour < 0 || hour >= 24) {
            throw new RangeError(`Hour must be in [0, 24): ${hour}`);
        }
        this.hour = hour;
    }

    setActivity(activity: BrowserActivitySnapshot): void {
        this.activity = { ...activity };
    }

    setTarget(target: VirtualTarget): void {
        if (target.kind === 'cursor') this.activity = { ...this.activity, cursor: { ...target } };
        if (target.kind === 'tab') this.activity = { ...this.activity, tabTarget: { ...target } };
        if (target.kind === 'notification') this.activity = { ...this.activity, notificationTarget: { ...target } };
    }

    getTarget(kind: VirtualTargetKind): VirtualTarget | undefined {
        if (kind === 'cursor') return this.activity.cursor;
        if (kind === 'tab') return this.activity.tabTarget;
        return this.activity.notificationTarget;
    }

    consumeTarget(kind: VirtualTargetKind): void {
        const target = this.getTarget(kind);
        if (target) target.active = false;
    }

    private validateDimensions(width: number, height: number, floor: number): void {
        if (![width, height, floor].every(Number.isFinite)) {
            throw new TypeError('World dimensions must be finite numbers.');
        }
        if (width <= 0 || height <= 0 || floor < 0 || floor >= height) {
            throw new RangeError(`Invalid world dimensions: ${width}x${height}, floor=${floor}`);
        }
    }
}
