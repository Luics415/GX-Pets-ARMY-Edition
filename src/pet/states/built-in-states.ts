import { HorizontalDirection, StateResults, type StateResult } from '../../core/types';
import type { VirtualTargetKind } from '../../integrations/activity';
import type { Pet } from '../pet';
import type { PetState, StateEnvironment } from '../state';
import { StateRegistry } from '../state-registry';
import { States } from './ids';

const LEGACY_TICK_MS = 100;
const BALL_INTERACTION_FRAME_MS = 90;

class TimedState implements PetState {
    private elapsedMs = 0;

    constructor(
        readonly id: string,
        readonly animation: string,
        public direction: HorizontalDirection,
        private readonly durationMs: number,
    ) {}

    update(_pet: Pet, _environment: StateEnvironment, deltaMs: number): StateResult {
        this.elapsedMs += deltaMs;
        return this.elapsedMs > this.durationMs
            ? StateResults.complete()
            : StateResults.continue();
    }
}

class HorizontalMovementState implements PetState {
    private elapsedMs = 0;

    constructor(
        readonly id: string,
        readonly animation: string,
        public direction: HorizontalDirection,
        private readonly speedMultiplier: number,
        private readonly idleDurationMs: number,
    ) {}

    update(pet: Pet, environment: StateEnvironment, deltaMs: number): StateResult {
        this.elapsedMs += deltaMs;
        const distance = pet.speed * this.speedMultiplier * (deltaMs / LEGACY_TICK_MS);
        const maxRight = Math.max(0, environment.world.width * 0.95 - pet.width);

        if (this.direction === HorizontalDirection.Right) {
            pet.positionX(Math.min(maxRight, pet.x + distance));
            if (pet.isMoving && pet.x >= maxRight) return StateResults.complete();
        } else {
            pet.positionX(Math.max(0, pet.x - distance));
            if (pet.isMoving && pet.x <= 0) return StateResults.complete();
        }

        if (!pet.isMoving && this.elapsedMs > this.idleDurationMs) {
            return StateResults.complete();
        }
        return StateResults.continue();
    }
}

class ClimbWallLeftState implements PetState {
    readonly id = States.climbWallLeft;
    readonly animation = 'wallclimb';
    direction = HorizontalDirection.Left;

    update(pet: Pet, _environment: StateEnvironment, deltaMs: number): StateResult {
        const distance = pet.climbSpeedFor(deltaMs) * (deltaMs / LEGACY_TICK_MS);
        pet.positionBottom(pet.bottom + distance);
        if (pet.bottom >= pet.climbHeight) {
            pet.positionBottom(pet.climbHeight);
            return StateResults.complete();
        }
        return StateResults.continue();
    }
}

class JumpDownLeftState implements PetState {
    readonly id = States.jumpDownLeft;
    readonly animation = 'fall_from_grab';
    direction = HorizontalDirection.Right;

    update(pet: Pet, _environment: StateEnvironment, deltaMs: number): StateResult {
        const distance = pet.fallSpeed * (deltaMs / LEGACY_TICK_MS);
        pet.positionBottom(Math.max(pet.floor, pet.bottom - distance));
        return pet.bottom <= pet.floor
            ? StateResults.complete()
            : StateResults.continue();
    }
}

class ChaseState implements PetState {
    readonly id = States.chase;
    readonly animation = 'run';
    direction = HorizontalDirection.Left;

    update(pet: Pet, environment: StateEnvironment, deltaMs: number): StateResult {
        const ball = environment.world.ball;
        if (!ball || ball.paused || !ball.visible) {
            return StateResults.cancel(States.sitIdle);
        }

        const distance = pet.speed * (deltaMs / LEGACY_TICK_MS);
        if (pet.x > ball.x) {
            this.direction = HorizontalDirection.Left;
            pet.positionX(Math.max(0, pet.x - distance));
        } else {
            this.direction = HorizontalDirection.Right;
            pet.positionX(Math.min(environment.world.width - pet.width, pet.x + distance));
        }

        const nearFloor = ball.bottom < pet.width + pet.floor;
        const overlaps = ball.x < pet.x + pet.width && pet.x < ball.x + ball.radius * 2;
        const catchable = (ball.catchableAfterMs ?? 0) <= 0;
        if (catchable && nearFloor && overlaps) {
            ball.visible = false;
            ball.paused = true;
            environment.events.emit('ballCaught', { pet });
            return StateResults.complete();
        }
        return StateResults.continue();
    }
}

class ChaseFriendState implements PetState {
    readonly id = States.chaseFriend;
    readonly animation = 'run';
    direction = HorizontalDirection.Left;

    update(pet: Pet, environment: StateEnvironment, deltaMs: number): StateResult {
        const friend = pet.friend;
        if (!friend || !friend.isPlaying) {
            return StateResults.cancel(States.sitIdle);
        }
        const distance = pet.speed * (deltaMs / LEGACY_TICK_MS);
        if (pet.x > friend.x) {
            this.direction = HorizontalDirection.Left;
            pet.positionX(Math.max(0, pet.x - distance));
        } else {
            this.direction = HorizontalDirection.Right;
            pet.positionX(Math.min(environment.world.width - pet.width, pet.x + distance));
        }
        return StateResults.continue();
    }
}


class TargetChaseState implements PetState {
    direction = HorizontalDirection.Left;

    constructor(
        readonly id: string,
        readonly animation: string,
        private readonly targetKind: VirtualTargetKind,
        private readonly speedMultiplier = 1.25,
        private readonly consumeOnReach = true,
    ) {}

    update(pet: Pet, environment: StateEnvironment, deltaMs: number): StateResult {
        const target = environment.world.getTarget(this.targetKind);
        if (!target?.active) return StateResults.complete();

        const distance = pet.speed * this.speedMultiplier * (deltaMs / LEGACY_TICK_MS);
        if (pet.x + pet.width / 2 > target.x) {
            this.direction = HorizontalDirection.Left;
            pet.positionX(Math.max(0, pet.x - distance));
        } else {
            this.direction = HorizontalDirection.Right;
            pet.positionX(Math.min(environment.world.width - pet.width, pet.x + distance));
        }

        const horizontalDistance = Math.abs((pet.x + pet.width / 2) - target.x);
        const verticalDistance = Math.abs(pet.bottom - target.bottom);
        if (horizontalDistance <= Math.max(8, pet.width * 0.25) && verticalDistance <= pet.width) {
            if (this.consumeOnReach) environment.world.consumeTarget(this.targetKind);
            environment.events.emit('virtualTargetCaught', {
                pet,
                kind: this.targetKind,
                ...(target.id ? { targetId: target.id } : {}),
            });
            return StateResults.complete();
        }
        return StateResults.continue();
    }
}

export function createBuiltInStateRegistry(): StateRegistry {
    const registry = new StateRegistry();
    registry
        .register(States.sitIdle, () => new TimedState(
            States.sitIdle, 'idle', HorizontalDirection.Right, 50 * LEGACY_TICK_MS,
        ))
        .register(States.lie, () => new TimedState(
            States.lie, 'lie', HorizontalDirection.Right, 50 * LEGACY_TICK_MS,
        ))
        .register(States.wallHangLeft, () => new TimedState(
            States.wallHangLeft, 'wallgrab', HorizontalDirection.Left, 50 * LEGACY_TICK_MS,
        ))
        .register(States.wallDigLeft, () => new TimedState(
            States.wallDigLeft, 'walldig', HorizontalDirection.Left, 60 * LEGACY_TICK_MS,
        ))
        .register(States.wallNap, () => new TimedState(
            States.wallNap, 'wallnap', HorizontalDirection.Right, 50 * LEGACY_TICK_MS,
        ))
        .register(States.land, () => new TimedState(
            States.land, 'land', HorizontalDirection.Left, 10 * LEGACY_TICK_MS,
        ))
        .register(States.swipe, () => new TimedState(
            States.swipe, 'swipe', HorizontalDirection.Natural, 15 * LEGACY_TICK_MS,
        ))
        .register(States.catchBall, () => new TimedState(
            States.catchBall, 'catch_ball', HorizontalDirection.Natural, 10 * BALL_INTERACTION_FRAME_MS,
        ))
        .register(States.playBall, () => new TimedState(
            States.playBall, 'play_ball', HorizontalDirection.Natural, 16 * BALL_INTERACTION_FRAME_MS,
        ))
        .register(States.idleWithBall, () => new TimedState(
            States.idleWithBall, 'with_ball', HorizontalDirection.Natural, 16 * BALL_INTERACTION_FRAME_MS,
        ))
        .register(States.standRight, () => new TimedState(
            States.standRight, 'stand', HorizontalDirection.Right, 60 * LEGACY_TICK_MS,
        ))
        .register(States.standLeft, () => new TimedState(
            States.standLeft, 'stand', HorizontalDirection.Left, 60 * LEGACY_TICK_MS,
        ))
        .register(States.walkRight, () => new HorizontalMovementState(
            States.walkRight, 'walk', HorizontalDirection.Right, 1, 60 * LEGACY_TICK_MS,
        ))
        .register(States.walkLeft, () => new HorizontalMovementState(
            States.walkLeft, 'walk', HorizontalDirection.Left, 1, 60 * LEGACY_TICK_MS,
        ))
        .register(States.runRight, () => new HorizontalMovementState(
            States.runRight, 'walk_fast', HorizontalDirection.Right, 1.6, 130 * LEGACY_TICK_MS,
        ))
        .register(States.runLeft, () => new HorizontalMovementState(
            States.runLeft, 'walk_fast', HorizontalDirection.Left, 1.6, 130 * LEGACY_TICK_MS,
        ))
        .register(States.climbWallLeft, () => new ClimbWallLeftState())
        .register(States.jumpDownLeft, () => new JumpDownLeftState())
        .register(States.chase, () => new ChaseState())
        .register(States.chaseFriend, () => new ChaseFriendState())
        .register(States.followCursor, () => new TargetChaseState(
            States.followCursor, 'run', 'cursor', 1.15, false,
        ))
        .register(States.chaseTab, () => new TargetChaseState(
            States.chaseTab, 'run', 'tab', 1.35,
        ))
        .register(States.catchNotification, () => new TargetChaseState(
            States.catchNotification, 'run', 'notification', 1.45,
        ));
    return registry;
}
