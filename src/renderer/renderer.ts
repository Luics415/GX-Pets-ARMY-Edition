import type { PetRenderSnapshot } from '../core/types';
import type { World } from '../engine/world';

export interface PetRenderer {
    initialize?(world: World): void | Promise<void>;
    render(pets: readonly PetRenderSnapshot[], world: World): void;
    resize?(world: World): void;
    dispose?(): void;
}

export class NullRenderer implements PetRenderer {
    render(_pets: readonly PetRenderSnapshot[], _world: World): void {}
}
