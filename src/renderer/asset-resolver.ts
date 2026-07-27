import type { PetRenderSnapshot } from '../core/types';

export class LegacyGifAssetResolver {
    constructor(private readonly baseUri: string) {}

    resolve(snapshot: Pick<PetRenderSnapshot, 'speciesId' | 'color' | 'animation'>): string {
        const base = this.baseUri.replace(/\/$/, '');
        const normalizedColor = snapshot.color.replaceAll(' ', '_');
        return `${base}/${snapshot.speciesId}/${normalizedColor}_${snapshot.animation}_8fps.gif`;
    }
}
