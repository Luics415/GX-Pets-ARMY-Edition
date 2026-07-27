export interface RandomSource {
    next(): number;
}

export class MathRandomSource implements RandomSource {
    next(): number {
        return Math.random();
    }
}

/** Deterministic PRNG for tests, replays and reproducible pet behavior. */
export class SeededRandomSource implements RandomSource {
    private state: number;

    constructor(seed: number) {
        this.state = seed >>> 0 || 0x9e3779b9;
    }

    next(): number {
        let x = this.state;
        x ^= x << 13;
        x ^= x >>> 17;
        x ^= x << 5;
        this.state = x >>> 0;
        return this.state / 0x1_0000_0000;
    }
}

export function randomInt(random: RandomSource, min: number, max: number): number {
    if (!Number.isFinite(min) || !Number.isFinite(max) || max < min) {
        throw new RangeError(`Invalid random integer range: ${min}..${max}`);
    }
    return Math.floor(random.next() * (max - min + 1)) + min;
}
