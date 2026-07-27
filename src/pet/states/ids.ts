export const States = {
    sitIdle: 'sit-idle',
    walkRight: 'walk-right',
    walkLeft: 'walk-left',
    runRight: 'run-right',
    runLeft: 'run-left',
    lie: 'lie',
    wallHangLeft: 'wall-hang-left',
    wallDigLeft: 'wall-dig-left',
    wallNap: 'wall-nap',
    climbWallLeft: 'climb-wall-left',
    jumpDownLeft: 'jump-down-left',
    land: 'land',
    swipe: 'swipe',
    catchBall: 'catch-ball',
    playBall: 'play-ball',
    idleWithBall: 'idle-with-ball',
    chase: 'chase',
    chaseFriend: 'chase-friend',
    standRight: 'stand-right',
    standLeft: 'stand-left',
    followCursor: 'follow-cursor',
    chaseTab: 'chase-tab',
    catchNotification: 'catch-notification',
} as const;

export type BuiltInStateId = (typeof States)[keyof typeof States];

export function isStateAboveGround(state: string): boolean {
    return state === States.climbWallLeft ||
        state === States.wallDigLeft ||
        state === States.wallNap ||
        state === States.jumpDownLeft ||
        state === States.land ||
        state === States.wallHangLeft;
}
