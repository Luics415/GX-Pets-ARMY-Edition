import { BehaviorGraph } from '../behavior/behavior-graph';
import type { EventBus } from '../core/event-bus';
import type { RandomSource } from '../core/random';
import {
    HorizontalDirection,
    type PetColor,
    type PetRenderSnapshot,
    type PetSaveData,
    type PetSize,
    type StateId,
    type EquippedCosmetics,
} from '../core/types';
import type { EngineEvents } from '../engine/events';
import type { World } from '../engine/world';
import type { VirtualTargetKind } from '../integrations/activity';
import type { SpeciesDefinition } from './species';
import { StateRegistry } from './state-registry';
import { PetStateMachine } from './pet-state-machine';
import { isStateAboveGround, States } from './states/ids';

const WIDTHS: Record<PetSize, number> = {
    nano: 44,
    small: 68,
    medium: 100,
    large: 150,
};

export interface PetOptions {
    id: string;
    name: string;
    species: SpeciesDefinition;
    color: PetColor;
    size: PetSize;
    x: number;
    bottom: number;
    floor: number;
    worldHeight: number;
    startingState?: StateId;
    cosmetics?: EquippedCosmetics;
}

export class Pet {
    readonly id: string;
    private _name: string;
    readonly species: SpeciesDefinition;
    readonly color: PetColor;
    readonly size: PetSize;
    readonly width: number;
    readonly speed: number;
    readonly fallSpeed: number;
    private readonly baseClimbSpeed: number;
    private readonly adaptiveClimbHeight: boolean;
    private readonly random: RandomSource;
    private _climbHeight: number;
    private climbVariation = 0;
    private climbVariationElapsedMs = 0;
    private climbVariationDurationMs = 1000;
    readonly floor: number;

    private readonly machine: PetStateMachine;
    private _x: number;
    private _bottom: number;
    private _friend: Pet | undefined;
    private speech: { message: string; expiresAt: number } | undefined;
    private ageMs = 0;
    private cosmetics: EquippedCosmetics;

    constructor(
        options: PetOptions,
        registry: StateRegistry,
        random: RandomSource,
        events: EventBus<EngineEvents>,
    ) {
        if (!options.species.colors.includes(options.color)) {
            throw new Error(`Color ${options.color} is invalid for species ${options.species.id}`);
        }
        this.id = options.id;
        this._name = options.name;
        this.species = options.species;
        this.color = options.color;
        this.size = options.size;
        this.width = WIDTHS[options.size];
        this.floor = options.floor;
        this.random = random;
        this.cosmetics = { ...(options.cosmetics ?? {}) };
        this._x = Math.max(0, options.x);
        this._bottom = Math.max(options.floor, options.bottom);

        const movement = options.species.movement;
        const randomized = movement.baseSpeed === 0
            ? 0
            : movement.baseSpeed * (0.7 + random.next() * 0.6);
        this.speed = randomized * (movement.speedMultiplier ?? 1);
        this.baseClimbSpeed = movement.climbSpeed ?? 1;
        this.fallSpeed = movement.fallSpeed ?? 5;
        this.adaptiveClimbHeight = movement.adaptiveClimbHeight ?? false;
        this._climbHeight = movement.climbHeight ?? 100;
        this.adjustToWorld(options.worldHeight);

        const behavior = BehaviorGraph.fromLegacy(options.species.legacyBehavior);
        this.machine = new PetStateMachine(
            this,
            behavior,
            registry,
            random,
            events,
            options.startingState,
        );
    }

    get name(): string {
        return this._name;
    }

    rename(name: string): void {
        const normalized = name.trim().replace(/\s+/g, ' ').slice(0, 24);
        if (!normalized) throw new Error('Pet name cannot be empty.');
        this._name = normalized;
    }

    get climbHeight(): number {
        return this._climbHeight;
    }

    get x(): number {
        return this._x;
    }

    get bottom(): number {
        return this._bottom;
    }

    get state(): StateId {
        return this.machine.stateId;
    }

    get friend(): Pet | undefined {
        return this._friend;
    }

    get hasFriend(): boolean {
        return this._friend !== undefined;
    }

    get isMoving(): boolean {
        return this.speed !== 0;
    }

    get canSwipe(): boolean {
        return !isStateAboveGround(this.state);
    }

    get canChase(): boolean {
        return !isStateAboveGround(this.state) && this.isMoving;
    }

    get isPlaying(): boolean {
        return this.isMoving && (this.state === States.runRight || this.state === States.runLeft);
    }

    get isBusyWithInteraction(): boolean {
        return this.state === States.chase ||
            this.state === States.followCursor ||
            this.state === States.chaseTab ||
            this.state === States.catchNotification ||
            this.state === States.swipe ||
            this.state === States.catchBall ||
            this.state === States.playBall ||
            this.state === States.idleWithBall;
    }

    climbSpeedFor(deltaMs: number): number {
        if (!this.adaptiveClimbHeight) return this.baseClimbSpeed;
        this.climbVariationElapsedMs += deltaMs;
        if (this.climbVariationElapsedMs >= this.climbVariationDurationMs) {
            this.climbVariation = Math.floor(this.random.next() * 6) - 4;
            this.climbVariationDurationMs = 1000 + Math.floor(this.random.next() * 1600);
            this.climbVariationElapsedMs = 0;
        }
        return Math.max(0.5, this.baseClimbSpeed + this.climbVariation);
    }

    adjustToWorld(worldHeight: number): void {
        if (!this.adaptiveClimbHeight) return;
        const minHeight = Math.floor(worldHeight * 0.3);
        const maxHeight = Math.floor(worldHeight * 0.8);
        const low = Math.max(this.width * 2, minHeight);
        const high = Math.max(low, Math.min(worldHeight - this.width, maxHeight));
        this._climbHeight = low + Math.floor(this.random.next() * (high - low + 1));
    }

    update(world: World, deltaMs: number): void {
        this.ageMs += deltaMs;
        this.machine.update(world, deltaMs);
        if (this.speech && this.ageMs >= this.speech.expiresAt) {
            this.speech = undefined;
        }
    }

    positionX(value: number): void {
        this._x = Number.isFinite(value) ? value : this._x;
    }

    positionBottom(value: number): void {
        this._bottom = Number.isFinite(value) ? value : this._bottom;
    }

    makeFriendsWith(friend: Pet): boolean {
        if (friend === this) return false;
        this._friend = friend;
        return true;
    }

    recoverFriend(friend: Pet | undefined): void {
        this._friend = friend;
    }

    swipe(world: World, events: EventBus<EngineEvents>): boolean {
        if (!this.canSwipe) return false;
        const triggered = this.machine.triggerTemporary(
            this.species.temporarySwipeState ?? States.swipe,
            world,
            true,
        );
        if (triggered) this.say('👋', 3000, events);
        return triggered;
    }

    chaseBall(world: World): boolean {
        if (!this.canChase || !world.ball || world.ball.paused) return false;
        this.machine.transitionTo(States.chase, undefined, true);
        return true;
    }

    chaseFriend(): boolean {
        if (!this.canChase || !this.friend?.isPlaying) return false;
        this.machine.transitionTo(States.chaseFriend, undefined, true);
        return true;
    }

    startSocialWalk(world: World, moveRight: boolean): boolean {
        if (!this.canChase) return false;
        return this.machine.triggerTemporary(moveRight ? States.runRight : States.runLeft, world, true);
    }

    startSocialRest(world: World): boolean {
        if (!this.canSwipe) return false;
        return this.machine.triggerTemporary(States.lie, world, true);
    }

    chaseVirtualTarget(world: World, kind: VirtualTargetKind, interruptCurrent = false): boolean {
        if (!this.canChase || !world.getTarget(kind)?.active) return false;
        const stateId = kind === 'cursor'
            ? States.followCursor
            : kind === 'tab'
                ? States.chaseTab
                : States.catchNotification;
        return this.machine.triggerTemporary(stateId, world, interruptCurrent);
    }

    equipCosmetic(
        slot: 'skin' | 'hat',
        itemId: string | undefined,
        events?: EventBus<EngineEvents>,
    ): void {
        if (slot === 'skin') {
            this.cosmetics = itemId === undefined
                ? { ...(this.cosmetics.hatId ? { hatId: this.cosmetics.hatId } : {}) }
                : { ...this.cosmetics, skinId: itemId };
        } else {
            this.cosmetics = itemId === undefined
                ? { ...(this.cosmetics.skinId ? { skinId: this.cosmetics.skinId } : {}) }
                : { ...this.cosmetics, hatId: itemId };
        }
        events?.emit('cosmeticEquipped', itemId === undefined
            ? { pet: this, slot }
            : { pet: this, slot, itemId });
    }

    say(message: string, durationMs: number, events: EventBus<EngineEvents>): void {
        this.speech = { message, expiresAt: this.ageMs + durationMs };
        events.emit('petSpeech', { pet: this, message, durationMs });
    }

    recoverState(state: StateId, world: World): void {
        const temporaryStates = new Set<StateId>([
            States.swipe,
            States.followCursor,
            States.chaseTab,
            States.catchNotification,
        ]);
        const safeState = temporaryStates.has(state)
            ? this.species.legacyBehavior.startingState
            : state;
        this.machine.recover(safeState, world);
        if (!isStateAboveGround(safeState)) this.positionBottom(this.floor);
    }

    renderSnapshot(): PetRenderSnapshot {
        const base: PetRenderSnapshot = {
            id: this.id,
            name: this.name,
            speciesId: this.species.id,
            color: this.color,
            size: this.size,
            width: this.width,
            x: this.x,
            bottom: this.bottom,
            animation: this.machine.animation,
            direction: this.machine.direction ?? HorizontalDirection.Right,
            state: this.state,
        };
        const withCosmetics = Object.keys(this.cosmetics).length > 0
            ? { ...base, cosmetics: { ...this.cosmetics } }
            : base;
        return this.speech ? { ...withCosmetics, speech: this.speech.message } : withCosmetics;
    }

    save(): PetSaveData {
        const base: PetSaveData = {
            id: this.id,
            name: this.name,
            speciesId: this.species.id,
            color: this.color,
            size: this.size,
            x: this.x,
            bottom: this.bottom,
            state: this.machine.persistentStateId,
        };
        const withFriend = this.friend ? { ...base, friendId: this.friend.id } : base;
        return {
            ...withFriend,
            ...(this.cosmetics.skinId ? { skinId: this.cosmetics.skinId } : {}),
            ...(this.cosmetics.hatId ? { hatId: this.cosmetics.hatId } : {}),
        };
    }
}
