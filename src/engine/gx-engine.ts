import { EventBus } from '../core/event-bus';
import { MathRandomSource, randomInt, type RandomSource } from '../core/random';
import type {
    EngineSnapshot,
    PetColor,
    PetRenderSnapshot,
    PetSize,
    SpeciesId,
    EquippedCosmetics,
} from '../core/types';
import { Pet } from '../pet/pet';
import { createBuiltInStateRegistry } from '../pet/states/built-in-states';
import type { StateRegistry } from '../pet/state-registry';
import { SpeciesCatalog } from '../pet/species';
import type { PetRenderer } from '../renderer/renderer';
import type { VirtualTarget, VirtualTargetKind } from '../integrations/activity';
import { NullRenderer } from '../renderer/renderer';
import type { EngineEvents } from './events';
import { World } from './world';

export interface EngineOptions {
    world: World;
    species: SpeciesCatalog;
    renderer?: PetRenderer;
    random?: RandomSource;
    stateRegistry?: StateRegistry;
}

export interface SpawnPetOptions {
    speciesId: SpeciesId;
    color?: PetColor;
    size?: PetSize;
    name?: string;
    x?: number;
    bottom?: number;
    id?: string;
    cosmetics?: EquippedCosmetics;
}

export class GxPetsEngine {
    readonly world: World;
    readonly events = new EventBus<EngineEvents>();
    readonly species: SpeciesCatalog;

    private readonly petsById = new Map<string, Pet>();
    private readonly renderer: PetRenderer;
    private readonly random: RandomSource;
    private readonly registry: StateRegistry;
    private nextPetId = 1;

    constructor(options: EngineOptions) {
        this.world = options.world;
        this.species = options.species;
        this.renderer = options.renderer ?? new NullRenderer();
        this.random = options.random ?? new MathRandomSource();
        this.registry = options.stateRegistry ?? createBuiltInStateRegistry();
        void this.renderer.initialize?.(this.world);
    }

    get pets(): readonly Pet[] {
        return [...this.petsById.values()];
    }

    spawn(options: SpawnPetOptions): Pet {
        const definition = this.species.get(options.speciesId);
        const color = options.color ?? definition.colors[0]!;
        const size = options.size ?? 'medium';
        const id = options.id ?? `pet-${this.nextPetId++}`;
        if (this.petsById.has(id)) throw new Error(`Pet id already exists: ${id}`);
        const numericId = /^pet-(\d+)$/.exec(id)?.[1];
        if (numericId) this.nextPetId = Math.max(this.nextPetId, Number(numericId) + 1);

        const names = definition.names;
        const name = options.name ?? (
            names.length > 0
                ? names[randomInt(this.random, 0, names.length - 1)]!
                : `${definition.id}-${id}`
        );
        const width = size === 'nano' ? 44 : size === 'small' ? 68 : size === 'large' ? 150 : 100;
        const maxX = Math.max(0, this.world.width * 0.7 - width);
        const x = options.x ?? this.random.next() * maxX;
        const bottom = options.bottom ?? this.world.floor;

        const pet = new Pet({
            id,
            name,
            species: definition,
            color,
            size,
            x,
            bottom,
            floor: this.world.floor,
            worldHeight: this.world.height,
            ...(options.cosmetics ? { cosmetics: options.cosmetics } : {}),
        }, this.registry, this.random, this.events);
        this.petsById.set(id, pet);
        this.events.emit('petSpawned', { pet });
        return pet;
    }

    renamePet(petId: string, name: string): boolean {
        const pet = this.petsById.get(petId);
        if (!pet) return false;
        pet.rename(name);
        return true;
    }

    randomizePetName(petId: string): string | undefined {
        const pet = this.petsById.get(petId);
        if (!pet) return undefined;
        const usedNames = new Set(this.pets
            .filter((candidate) => candidate.id !== petId)
            .map((candidate) => candidate.name.toLocaleLowerCase()));
        const uniqueNames = [...new Set(pet.species.names.map((name) => name.trim()).filter(Boolean))];
        const unusedNames = uniqueNames.filter((name) =>
            name.toLocaleLowerCase() !== pet.name.toLocaleLowerCase() &&
            !usedNames.has(name.toLocaleLowerCase()),
        );
        const candidates = unusedNames.length > 0
            ? unusedNames
            : uniqueNames.filter((name) => name.toLocaleLowerCase() !== pet.name.toLocaleLowerCase());
        if (candidates.length === 0) return pet.name;
        const name = candidates[randomInt(this.random, 0, candidates.length - 1)]!;
        pet.rename(name);
        return pet.name;
    }

    remove(petId: string): boolean {
        const removed = this.petsById.delete(petId);
        if (removed) this.events.emit('petRemoved', { petId });
        return removed;
    }

    clear(): void {
        for (const petId of [...this.petsById.keys()]) this.remove(petId);
    }

    update(deltaMs: number): void {
        if (!Number.isFinite(deltaMs) || deltaMs < 0) {
            throw new RangeError(`deltaMs must be a non-negative finite number: ${deltaMs}`);
        }
        this.seekNewFriends();
        for (const pet of this.petsById.values()) {
            if (pet.hasFriend && pet.state !== 'chase-friend' && !pet.isBusyWithInteraction && pet.isMoving && pet.friend?.isPlaying) {
                pet.chaseFriend();
            }
            pet.update(this.world, deltaMs);
        }
        this.renderer.render(this.renderSnapshots(), this.world);
    }


    setVirtualTarget(target: VirtualTarget, petId?: string): boolean {
        this.world.setTarget(target);
        const interruptCurrent = target.kind !== 'cursor';
        if (petId) {
            return this.petsById.get(petId)?.chaseVirtualTarget(
                this.world,
                target.kind,
                interruptCurrent,
            ) ?? false;
        }

        const candidates = this.pets
            .filter((pet) => pet.canChase)
            .sort((a, b) =>
                Math.abs((a.x + a.width / 2) - target.x) -
                Math.abs((b.x + b.width / 2) - target.x),
            );
        for (const pet of candidates) {
            if (pet.chaseVirtualTarget(this.world, target.kind, interruptCurrent)) return true;
        }
        return false;
    }

    setVirtualTargetForAll(target: VirtualTarget): number {
        this.world.setTarget(target);
        const interruptCurrent = target.kind !== 'cursor';
        let started = 0;
        for (const pet of this.pets) {
            if (pet.chaseVirtualTarget(this.world, target.kind, interruptCurrent)) started += 1;
        }
        return started;
    }

    clearVirtualTarget(kind: VirtualTargetKind): void {
        this.world.consumeTarget(kind);
    }

    equipCosmetic(petId: string, slot: 'skin' | 'hat' | 'hand', itemId?: string): boolean {
        const pet = this.petsById.get(petId);
        if (!pet) return false;
        pet.equipCosmetic(slot, itemId, this.events);
        return true;
    }

    resize(width: number, height: number, floor = this.world.floor): void {
        this.world.resize(width, height, floor);
        for (const pet of this.petsById.values()) pet.adjustToWorld(height);
        this.renderer.resize?.(this.world);
    }

    renderSnapshots(): readonly PetRenderSnapshot[] {
        return this.pets.map((pet) => pet.renderSnapshot());
    }

    save(): EngineSnapshot {
        return { version: 1, pets: this.pets.map((pet) => pet.save()) };
    }

    restore(snapshot: EngineSnapshot): void {
        if (snapshot.version !== 1) throw new Error(`Unsupported snapshot version: ${snapshot.version}`);
        this.clear();
        const recovered = new Map<string, Pet>();
        for (const saved of snapshot.pets) {
            const pet = this.spawn({
                id: saved.id,
                speciesId: saved.speciesId,
                color: saved.color,
                size: saved.size,
                name: saved.name,
                x: saved.x,
                bottom: saved.bottom,
                cosmetics: {
                    ...(saved.skinId ? { skinId: saved.skinId } : {}),
                    ...(saved.hatId ? { hatId: saved.hatId } : {}),
                    ...(saved.handId ? { handId: saved.handId } : {}),
                },
            });
            pet.recoverState(saved.state, this.world);
            recovered.set(saved.id, pet);
        }
        for (const saved of snapshot.pets) {
            if (saved.friendId) recovered.get(saved.id)?.recoverFriend(recovered.get(saved.friendId));
        }
    }

    dispose(): void {
        this.renderer.dispose?.();
        this.events.clear();
        this.petsById.clear();
    }


    private closestPetTo(x: number): Pet | undefined {
        let closest: Pet | undefined;
        let closestDistance = Number.POSITIVE_INFINITY;
        for (const pet of this.petsById.values()) {
            if (!pet.canChase) continue;
            const distance = Math.abs((pet.x + pet.width / 2) - x);
            if (distance < closestDistance) {
                closest = pet;
                closestDistance = distance;
            }
        }
        return closest;
    }

    private seekNewFriends(): void {
        const friendless = this.pets.filter((pet) => !pet.hasFriend);
        if (friendless.length <= 1) return;
        for (const pet of friendless) {
            const friend = friendless.find((candidate) =>
                candidate !== pet &&
                candidate.canChase &&
                candidate.x > pet.x &&
                candidate.x < pet.x + pet.width,
            );
            if (!friend) continue;
            if (pet.makeFriendsWith(friend)) {
                friend.makeFriendsWith(pet);
                pet.say('❤️', 2000, this.events);
                friend.say('❤️', 2000, this.events);
                this.events.emit('petsBecameFriends', { first: pet, second: friend });
            }
        }
    }
}
