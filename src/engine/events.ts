import type { Pet } from '../pet/pet';
import type { StateId } from '../core/types';
import type { VirtualTargetKind } from '../integrations/activity';

export interface EngineEvents extends Record<string, unknown> {
    petSpawned: { pet: Pet };
    petRemoved: { petId: string };
    petStateChanged: { pet: Pet; from: StateId; to: StateId };
    petSpeech: { pet: Pet; message: string; durationMs: number };
    petsBecameFriends: { first: Pet; second: Pet };
    ballCaught: { pet: Pet };
    virtualTargetCaught: { pet: Pet; kind: VirtualTargetKind; targetId?: string };
    cosmeticEquipped: { pet: Pet; slot: 'skin' | 'hat' | 'hand'; itemId?: string };
}
