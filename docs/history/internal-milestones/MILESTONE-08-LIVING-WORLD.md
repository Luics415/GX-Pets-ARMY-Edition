# Milestone 08 — Living World and Coordinated Interactions

GX Pets v0.7.0 resolves the immediate ball capture and multi-pet target contention found during Opera GX testing.

## Engine changes

- Ball snapshots may define `catchableAfterMs`.
- `ChaseState` ignores overlap until the grace period expires.
- `setVirtualTarget` tries pets by distance until one accepts the target.
- `setVirtualTargetForAll` coordinates shared cursor and notification targets.
- Priority temporary states can interrupt cursor following while retaining a safe held state.
- Ball and friend chases clear stale temporary holds.
- Interaction states are protected from automatic friend chasing.
- Sidebar sizes are 68/100/150 px.

## Opera adapter changes

- Balls launch from alternating scene edges and all available pets chase them.
- Cursor and notifications can engage all pets.
- Pet clicks use renderer-owned `data-pet-id`.
- The environment panel provides auto/manual day phase, season and weather.
- The scene is composed from CSS layers rather than raster backgrounds, retaining responsiveness and avoiding new binary asset licensing.
