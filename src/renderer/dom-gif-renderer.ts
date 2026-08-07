import { HorizontalDirection, type PetRenderSnapshot } from '../core/types';
import type { World } from '../engine/world';
import type { PetRenderer } from './renderer';

export interface PetAssetResolver {
    resolvePet(snapshot: PetRenderSnapshot): string;
    /**
     * Resolve a neutral reference animation for the same visual variant.
     * Its source width defines the pixel density used by all animations so
     * differently-sized GIF canvases do not make the pet appear to shrink.
     */
    resolveReferencePet?(snapshot: PetRenderSnapshot): string;
    resolveHat?(hatId: string, snapshot: PetRenderSnapshot): string | undefined;
    resolveHand?(handId: string, snapshot: PetRenderSnapshot): string | undefined;
}

export type SpriteScaleMode = 'contain' | 'constant-pixel-density';

export interface DomGifRendererOptions {
    /** Keep nearest-neighbour scaling for pixel art. */
    pixelated?: boolean;
    classPrefix?: string;
    /**
     * `contain` fits every GIF canvas inside one square.
     * `constant-pixel-density` preserves a stable source-pixel scale between
     * animations, avoiding visual size changes caused by different GIF canvases.
     */
    scaleMode?: SpriteScaleMode;
}

export interface ImageDimensions {
    width: number;
    height: number;
}

export interface SpriteLayout {
    width: number;
    height: number;
}

export interface DomGifRendererDiagnostics {
    mountedPets: number;
    failedSpriteCount: number;
    failedDimensionCount: number;
    failedSpriteUrls: readonly string[];
    failedDimensionUrls: readonly string[];
}

/**
 * Keep the same source-pixel density across animation files. The reference
 * width is normally the idle GIF width for the same species/color/skin.
 */
export function computeConstantPixelDensityLayout(
    boxSize: number,
    reference: ImageDimensions,
    current: ImageDimensions,
): SpriteLayout {
    if (
        !Number.isFinite(boxSize) || boxSize <= 0 ||
        !Number.isFinite(reference.width) || reference.width <= 0 ||
        !Number.isFinite(current.width) || current.width <= 0 ||
        !Number.isFinite(current.height) || current.height <= 0
    ) {
        return { width: boxSize, height: boxSize };
    }
    const scale = boxSize / reference.width;
    return {
        width: current.width * scale,
        height: current.height * scale,
    };
}

interface DomPetElements {
    root: HTMLDivElement;
    sprite: HTMLImageElement;
    speech: HTMLDivElement;
    hat: HTMLImageElement;
    hand: HTMLImageElement;
    currentSpriteUrl: string | undefined;
    currentHatUrl: string | undefined;
    currentHandUrl: string | undefined;
    latestSnapshot: PetRenderSnapshot | undefined;
}

/**
 * Renderer designed to preserve the exact upstream GIF cadence and artwork.
 * It never decodes/rebuilds frames and only replaces `src` when the animation
 * actually changes, preventing visible GIF restarts on every engine tick.
 */
export class DomGifRenderer implements PetRenderer {
    private readonly pets = new Map<string, DomPetElements>();
    private readonly prefix: string;
    private readonly pixelated: boolean;
    private readonly scaleMode: SpriteScaleMode;
    private readonly dimensions = new Map<string, ImageDimensions>();
    private readonly dimensionLoads = new Map<string, Promise<ImageDimensions | undefined>>();
    private readonly failedDimensionLoads = new Set<string>();
    /** Animation files that failed to load. They are redirected to the neutral idle GIF. */
    private readonly failedSpriteUrls = new Set<string>();

    constructor(
        private readonly container: HTMLElement,
        private readonly assets: PetAssetResolver,
        options: DomGifRendererOptions = {},
    ) {
        this.prefix = options.classPrefix ?? 'gx-pet';
        this.pixelated = options.pixelated ?? true;
        this.scaleMode = options.scaleMode ?? 'contain';
    }

    initialize(world: World): void {
        const style = this.container.style;
        if (!style.position) style.position = 'relative';
        style.overflow = 'hidden';
        style.width = style.width || `${world.width}px`;
        style.height = style.height || `${world.height}px`;
    }

    render(snapshots: readonly PetRenderSnapshot[], world: World): void {
        const environment = world.environment.snapshot;
        this.container.dataset.dayPhase = environment.dayPhase;
        this.container.dataset.season = environment.season;
        this.container.dataset.weather = environment.weather.kind;
        const alive = new Set(snapshots.map((snapshot) => snapshot.id));
        for (const [id, elements] of this.pets) {
            if (!alive.has(id)) {
                elements.root.remove();
                this.pets.delete(id);
            }
        }
        for (const snapshot of snapshots) this.renderPet(snapshot);
    }

    resize(world: World): void {
        this.container.style.width = `${world.width}px`;
        this.container.style.height = `${world.height}px`;
    }

    getDiagnostics(): DomGifRendererDiagnostics {
        return {
            mountedPets: this.pets.size,
            failedSpriteCount: this.failedSpriteUrls.size,
            failedDimensionCount: this.failedDimensionLoads.size,
            failedSpriteUrls: [...this.failedSpriteUrls],
            failedDimensionUrls: [...this.failedDimensionLoads],
        };
    }

    dispose(): void {
        for (const elements of this.pets.values()) elements.root.remove();
        this.pets.clear();
        this.dimensions.clear();
        this.dimensionLoads.clear();
        this.failedDimensionLoads.clear();
        this.failedSpriteUrls.clear();
    }

    private renderPet(snapshot: PetRenderSnapshot): void {
        const elements = this.pets.get(snapshot.id) ?? this.createPetElements(snapshot.id);
        const { root, sprite, speech, hat, hand } = elements;
        elements.latestSnapshot = snapshot;

        root.style.left = `${Math.round(snapshot.x)}px`;
        root.style.bottom = `${Math.round(snapshot.bottom)}px`;
        root.style.width = `${snapshot.width}px`;
        root.style.height = `${snapshot.width}px`;
        root.dataset.state = snapshot.state;
        root.dataset.species = snapshot.speciesId;

        const requestedSpriteUrl = this.assets.resolvePet(snapshot);
        const referenceSpriteUrl = this.assets.resolveReferencePet?.(snapshot);
        const spriteUrl = this.failedSpriteUrls.has(requestedSpriteUrl) && referenceSpriteUrl
            ? referenceSpriteUrl
            : requestedSpriteUrl;
        root.dataset.assetFallback = spriteUrl !== requestedSpriteUrl ? 'idle' : 'none';
        if (elements.currentSpriteUrl !== spriteUrl) {
            elements.currentSpriteUrl = spriteUrl;
            sprite.src = spriteUrl;
        }
        sprite.alt = `${snapshot.name}, ${snapshot.speciesId}`;
        this.applySpriteLayout(elements, snapshot);

        if (snapshot.speech) {
            speech.textContent = snapshot.speech;
            speech.style.display = 'block';
        } else {
            speech.style.display = 'none';
        }

        const hatId = snapshot.cosmetics?.hatId;
        const hatUrl = hatId ? this.assets.resolveHat?.(hatId, snapshot) : undefined;
        if (hatUrl) {
            if (elements.currentHatUrl !== hatUrl) {
                hat.src = hatUrl;
                elements.currentHatUrl = hatUrl;
            }
            hat.style.display = 'block';
            this.syncHatLayout(elements, snapshot);
        } else {
            hat.style.display = 'none';
            elements.currentHatUrl = undefined;
        }

        const handId = snapshot.cosmetics?.handId;
        const handUrl = handId ? this.assets.resolveHand?.(handId, snapshot) : undefined;
        if (handUrl) {
            if (elements.currentHandUrl !== handUrl) {
                hand.src = handUrl;
                elements.currentHandUrl = handUrl;
            }
            hand.alt = `${handId}, accesorio de ${snapshot.name}`;
            hand.style.display = 'block';
            root.dataset.hand = handId;
            this.syncHandLayout(elements, snapshot);
        } else {
            hand.style.display = 'none';
            elements.currentHandUrl = undefined;
            delete root.dataset.hand;
        }
    }

    private applySpriteLayout(elements: DomPetElements, snapshot: PetRenderSnapshot): void {
        const { sprite } = elements;
        const directionScale = snapshot.direction === HorizontalDirection.Left ? -1 : 1;
        sprite.style.transform = `translateX(-50%) scaleX(${directionScale})`;

        if (this.scaleMode !== 'constant-pixel-density' || !this.assets.resolveReferencePet) {
            sprite.style.width = `${snapshot.width}px`;
            sprite.style.height = `${snapshot.width}px`;
            sprite.style.objectFit = 'contain';
            this.syncHatLayout(elements, snapshot);
            return;
        }

        const currentUrl = elements.currentSpriteUrl;
        const referenceUrl = this.assets.resolveReferencePet(snapshot);
        if (!currentUrl) return;

        const current = this.readLoadedDimensions(currentUrl, sprite);
        const reference = this.dimensions.get(referenceUrl);
        if (current && reference) {
            const layout = computeConstantPixelDensityLayout(snapshot.width, reference, current);
            sprite.style.width = `${layout.width}px`;
            sprite.style.height = `${layout.height}px`;
            sprite.style.objectFit = 'fill';
            this.syncHatLayout(elements, snapshot);
            return;
        }

        // Stable fallback while the neutral reference image is loading.
        sprite.style.width = `${snapshot.width}px`;
        sprite.style.height = `${snapshot.width}px`;
        sprite.style.objectFit = 'contain';

        // Only preload the neutral reference. Do not recursively retry layout
        // while the current GIF is still loading: Promise.resolve() retries can
        // starve the browser's main thread and make the whole sidebar appear
        // frozen while animated GIFs continue in the compositor.
        if (!reference && !this.failedDimensionLoads.has(referenceUrl)) {
            void this.ensureDimensions(referenceUrl).then((loaded) => {
                if (!loaded) return;
                const latest = elements.latestSnapshot;
                if (latest && sprite.complete && sprite.naturalWidth > 0) {
                    this.applySpriteLayout(elements, latest);
                }
            });
        }
    }

    private readLoadedDimensions(url: string, image: HTMLImageElement): ImageDimensions | undefined {
        const cached = this.dimensions.get(url);
        if (cached) return cached;
        if (image.complete && image.naturalWidth > 0 && image.naturalHeight > 0) {
            const dimensions = { width: image.naturalWidth, height: image.naturalHeight };
            this.dimensions.set(url, dimensions);
            return dimensions;
        }
        return undefined;
    }

    private ensureDimensions(url: string): Promise<ImageDimensions | undefined> {
        const cached = this.dimensions.get(url);
        if (cached) return Promise.resolve(cached);
        if (this.failedDimensionLoads.has(url)) return Promise.resolve(undefined);
        const pending = this.dimensionLoads.get(url);
        if (pending) return pending;

        const load = new Promise<ImageDimensions | undefined>((resolve) => {
            const image = new Image();
            image.decoding = 'async';
            image.onload = () => {
                const dimensions = image.naturalWidth > 0 && image.naturalHeight > 0
                    ? { width: image.naturalWidth, height: image.naturalHeight }
                    : undefined;
                if (dimensions) this.dimensions.set(url, dimensions);
                this.dimensionLoads.delete(url);
                resolve(dimensions);
            };
            image.onerror = () => {
                this.dimensionLoads.delete(url);
                this.failedDimensionLoads.add(url);
                resolve(undefined);
            };
            image.src = url;
        });
        this.dimensionLoads.set(url, load);
        return load;
    }

    private syncHatLayout(elements: DomPetElements, snapshot: PetRenderSnapshot): void {
        const { sprite, hat } = elements;
        hat.style.width = sprite.style.width || `${snapshot.width}px`;
        hat.style.height = sprite.style.height || `${snapshot.width}px`;
        hat.style.transform = sprite.style.transform;
    }

    private syncHandLayout(elements: DomPetElements, snapshot: PetRenderSnapshot): void {
        const { hand } = elements;
        const facesLeft = snapshot.direction === HorizontalDirection.Left;
        const lying = snapshot.animation === 'lie';
        hand.style.width = `${Math.round(snapshot.width * (lying ? 0.46 : 0.56))}px`;
        hand.style.height = 'auto';
        hand.style.left = facesLeft ? (lying ? '25%' : '18%') : (lying ? '75%' : '82%');
        hand.style.bottom = `${Math.round(snapshot.width * (lying ? 0.02 : 0.08))}px`;
        hand.style.transform = `translateX(-50%) scaleX(${facesLeft ? -1 : 1})`;
    }

    private createPetElements(id: string): DomPetElements {
        const root = document.createElement('div');
        root.className = this.prefix;
        root.dataset.petId = id;
        Object.assign(root.style, {
            position: 'absolute',
            pointerEvents: 'auto',
            userSelect: 'none',
            cursor: 'pointer',
            transform: 'translateZ(0)',
            contain: 'layout style',
            overflow: 'visible',
        });

        const sprite = document.createElement('img');
        sprite.className = `${this.prefix}__sprite`;
        sprite.draggable = false;
        Object.assign(sprite.style, {
            position: 'absolute',
            left: '50%',
            bottom: '0',
            display: 'block',
            objectFit: 'contain',
            transformOrigin: 'center bottom',
            imageRendering: this.pixelated ? 'pixelated' : 'auto',
            maxWidth: 'none',
            maxHeight: 'none',
        });

        const hat = document.createElement('img');
        hat.className = `${this.prefix}__hat`;
        hat.draggable = false;
        Object.assign(hat.style, {
            position: 'absolute',
            left: '50%',
            bottom: '0',
            objectFit: 'fill',
            pointerEvents: 'auto',
            transformOrigin: 'center bottom',
            imageRendering: this.pixelated ? 'pixelated' : 'auto',
            display: 'none',
            maxWidth: 'none',
            maxHeight: 'none',
        });

        const hand = document.createElement('img');
        hand.className = `${this.prefix}__hand`;
        hand.draggable = false;
        Object.assign(hand.style, {
            position: 'absolute',
            objectFit: 'contain',
            pointerEvents: 'none',
            transformOrigin: 'center bottom',
            imageRendering: this.pixelated ? 'pixelated' : 'auto',
            display: 'none',
            maxWidth: 'none',
            maxHeight: 'none',
        });

        const speech = document.createElement('div');
        speech.className = `${this.prefix}__speech`;
        Object.assign(speech.style, {
            position: 'absolute',
            left: '50%',
            bottom: '100%',
            transform: 'translateX(-50%)',
            padding: '4px 7px',
            borderRadius: '8px',
            background: 'rgba(20, 20, 24, 0.92)',
            color: '#fff',
            font: '12px/1.2 system-ui, sans-serif',
            whiteSpace: 'nowrap',
            pointerEvents: 'auto',
            display: 'none',
        });

        root.append(sprite, hand, hat, speech);
        this.container.appendChild(root);
        const elements: DomPetElements = {
            root,
            sprite,
            speech,
            hat,
            hand,
            currentSpriteUrl: undefined,
            currentHatUrl: undefined,
            currentHandUrl: undefined,
            latestSnapshot: undefined,
        };
        sprite.addEventListener('load', () => {
            const url = elements.currentSpriteUrl;
            if (url && sprite.naturalWidth > 0 && sprite.naturalHeight > 0) {
                this.dimensions.set(url, { width: sprite.naturalWidth, height: sprite.naturalHeight });
            }
            const latest = elements.latestSnapshot;
            if (latest) this.applySpriteLayout(elements, latest);
        });
        sprite.addEventListener('error', () => {
            const failedUrl = elements.currentSpriteUrl;
            const latest = elements.latestSnapshot;
            if (!failedUrl || !latest) return;
            this.failedSpriteUrls.add(failedUrl);
            const fallbackUrl = this.assets.resolveReferencePet?.(latest);
            if (!fallbackUrl || fallbackUrl === failedUrl) return;
            root.dataset.assetFallback = 'idle';
            elements.currentSpriteUrl = fallbackUrl;
            sprite.src = fallbackUrl;
        });
        this.pets.set(id, elements);
        return elements;
    }
}
