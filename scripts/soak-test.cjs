const assert = require('node:assert/strict');
const {
  GxPetsEngine,
  SeededRandomSource,
  World,
  createBuiltInSpeciesCatalog,
} = require('../dist');

const catalog = createBuiltInSpeciesCatalog();
const species = catalog.list();
const world = new World(720, 860, 22, 12);
let engine = new GxPetsEngine({
  world,
  species: catalog,
  random: new SeededRandomSource(16001),
});

for (let index = 0; index < 8; index += 1) {
  const definition = species[index % species.length];
  engine.spawn({
    speciesId: definition.id,
    color: definition.colors[index % definition.colors.length],
    name: `RC-${index + 1}`,
    size: ['small', 'medium', 'large'][index % 3],
    x: 24 + index * 72,
  });
}

const startedAt = Date.now();
let saves = 0;
let restores = 0;
let targets = 0;
let balls = 0;
const steps = 500_000;

for (let tick = 0; tick < steps; tick += 1) {
  if (tick % 1700 === 0) {
    engine.setVirtualTargetForAll({
      kind: tick % 3400 === 0 ? 'notification' : 'tab',
      x: 80 + (tick % 520),
      bottom: 22,
      active: true,
    });
    targets += 1;
  }
  if (tick % 2300 === 0) {
    world.ball = {
      x: 40 + (tick % 600), bottom: 60, radius: 7,
      velocityX: tick % 4600 === 0 ? 140 : -140,
      velocityY: 210, paused: false, visible: true, catchableAfterMs: 700,
    };
    for (const pet of engine.pets) pet.chaseBall(world);
    balls += 1;
  }
  engine.update(16);
  if (world.ball?.visible) {
    world.ball.catchableAfterMs = Math.max(0, world.ball.catchableAfterMs - 16);
  }
  if (tick > 0 && tick % 25_000 === 0) {
    const snapshot = engine.save();
    saves += 1;
    const nextWorld = new World(720, 860, 22, 12);
    const next = new GxPetsEngine({
      world: nextWorld,
      species: catalog,
      random: new SeededRandomSource(16001 + tick),
    });
    next.restore(snapshot);
    engine = next;
    restores += 1;
  }
}

const snapshots = engine.renderSnapshots();
assert.equal(snapshots.length, 8);
for (const snapshot of snapshots) {
  assert.ok(Number.isFinite(snapshot.x));
  assert.ok(Number.isFinite(snapshot.bottom));
  assert.ok(snapshot.width > 0);
  assert.ok(catalog.has(snapshot.speciesId));
}
const final = engine.save();
assert.equal(final.pets.length, 8);
assert.equal(new Set(final.pets.map((pet) => pet.id)).size, 8);

console.log(JSON.stringify({
  ok: true,
  steps,
  pets: snapshots.length,
  saves,
  restores,
  targets,
  balls,
  elapsedMs: Date.now() - startedAt,
}, null, 2));
