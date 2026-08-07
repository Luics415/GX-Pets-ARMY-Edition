import type { PetRenderSnapshot } from '../core/types';
import type { PetAssetResolver } from './dom-gif-renderer';

export interface LayeredAssetResolverOptions {
    baseUri: string;
    hatsUri?: string;
    handsUri?: string;
    skinDirectories?: Readonly<Record<string, string>>;
}

export class LayeredLegacyGifAssetResolver implements PetAssetResolver {
    private readonly baseUri: string;
    private readonly hatsUri: string | undefined;
    private readonly handsUri: string | undefined;
    private readonly skinDirectories: Readonly<Record<string, string>>;

    constructor(options: LayeredAssetResolverOptions) {
        this.baseUri = options.baseUri.replace(/\/$/, '');
        this.hatsUri = options.hatsUri?.replace(/\/$/, '');
        this.handsUri = options.handsUri?.replace(/\/$/, '');
        this.skinDirectories = options.skinDirectories ?? {};
    }

    resolvePet(snapshot: PetRenderSnapshot): string {
        const skinDirectory = snapshot.cosmetics?.skinId
            ? this.skinDirectories[snapshot.cosmetics.skinId]
            : undefined;
        const speciesDirectory = skinDirectory ?? snapshot.speciesId;
        const color = snapshot.color.replaceAll(' ', '_');
        return `${this.baseUri}/${speciesDirectory}/${color}_${snapshot.animation}_8fps.gif`;
    }

    resolveReferencePet(snapshot: PetRenderSnapshot): string {
        const skinDirectory = snapshot.cosmetics?.skinId
            ? this.skinDirectories[snapshot.cosmetics.skinId]
            : undefined;
        const speciesDirectory = skinDirectory ?? snapshot.speciesId;
        const color = snapshot.color.replaceAll(' ', '_');
        return `${this.baseUri}/${speciesDirectory}/${color}_idle_8fps.gif`;
    }

    resolveHat(hatId: string, snapshot: PetRenderSnapshot): string | undefined {
        if (!this.hatsUri) return undefined;
        return `${this.hatsUri}/${hatId}/${snapshot.speciesId}_${snapshot.animation}.png`;
    }

    resolveHand(handId: string): string | undefined {
        if (!this.handsUri) return undefined;
        return `${this.handsUri}/${handId}.png`;
    }
}
