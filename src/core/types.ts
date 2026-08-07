export type StateId = string;
export type SpeciesId = string;
export type PetColor = string;

export type PetSize = 'nano' | 'small' | 'medium' | 'large';

export enum HorizontalDirection {
    Left = 'left',
    Right = 'right',
    Natural = 'natural',
}

export type StateStatus = 'continue' | 'complete' | 'cancel';

export interface StateResult {
    readonly status: StateStatus;
    /** Graph node used when a special state is cancelled. */
    readonly chooseFrom?: StateId;
}

export const StateResults = {
    continue(): StateResult {
        return { status: 'continue' };
    },
    complete(): StateResult {
        return { status: 'complete' };
    },
    cancel(chooseFrom?: StateId): StateResult {
        return chooseFrom === undefined
            ? { status: 'cancel' }
            : { status: 'cancel', chooseFrom };
    },
} as const;

export interface Point {
    x: number;
    bottom: number;
}

export interface BallSnapshot {
    x: number;
    bottom: number;
    radius: number;
    velocityX: number;
    velocityY: number;
    paused: boolean;
    visible: boolean;
    /** Milliseconds before the ball can be caught after launch. */
    catchableAfterMs?: number;
}

export interface EquippedCosmetics {
    skinId?: string;
    hatId?: string;
    handId?: string;
}

export interface PetRenderSnapshot {
    id: string;
    name: string;
    speciesId: SpeciesId;
    color: PetColor;
    size: PetSize;
    width: number;
    x: number;
    bottom: number;
    animation: string;
    direction: HorizontalDirection;
    state: StateId;
    speech?: string;
    cosmetics?: EquippedCosmetics;
}

export interface EngineSnapshot {
    version: 1;
    pets: readonly PetSaveData[];
}

export interface PetSaveData {
    id: string;
    name: string;
    speciesId: SpeciesId;
    color: PetColor;
    size: PetSize;
    x: number;
    bottom: number;
    state: StateId;
    friendId?: string;
    skinId?: string;
    hatId?: string;
    handId?: string;
}
