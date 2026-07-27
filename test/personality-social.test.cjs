const test = require('node:test');
const assert = require('node:assert/strict');
const {
    GxPetsEngine,
    PetProfileSystem,
    PetSocialSystem,
    SeededRandomSource,
    World,
    createBuiltInSpeciesCatalog,
} = require('../dist');

test('random pet names use species catalog and avoid active duplicates when possible', () => {
    const engine = new GxPetsEngine({
        world: new World(400, 600, 16),
        species: createBuiltInSpeciesCatalog(),
        random: new SeededRandomSource(101),
    });
    const first = engine.spawn({ speciesId: 'dog', color: 'black', name: 'Bella' });
    const second = engine.spawn({ speciesId: 'dog', color: 'red', name: 'Milo' });
    const next = engine.randomizePetName(first.id);
    assert.ok(next);
    assert.notEqual(next, 'Bella');
    assert.notEqual(next.toLowerCase(), second.name.toLowerCase());
    assert.ok(first.species.names.includes(next));
});

test('pet profiles persist personality, stats and favorites', () => {
    const profiles = new PetProfileSystem();
    const initial = profiles.ensure('pet-1', 'dog:pet-1', 1_000);
    assert.ok(initial.personality);
    profiles.record('pet-1', 'hello', undefined, 2_000);
    profiles.record('pet-1', 'ball', 'yarn', 3_000);
    profiles.record('pet-1', 'ball', 'yarn', 4_000);
    profiles.record('pet-1', 'toy', 'tennis', 5_000);
    const summary = profiles.get('pet-1', 86_401_000);
    assert.equal(summary.statistics.hellos, 1);
    assert.equal(summary.statistics.ballsCaught, 2);
    assert.equal(summary.favoriteToy, 'yarn');
    assert.equal(summary.daysTogether, 2);
    assert.ok(summary.friendshipLevel >= 1);
    const restored = new PetProfileSystem(profiles.snapshot());
    assert.deepEqual(restored.get('pet-1', 86_401_000), summary);
});

test('social bonds enforce cooldowns and restore from snapshots', () => {
    const social = new PetSocialSystem(undefined, 10_000);
    const first = social.interact('pet-1', 'pet-2', 'greet', 1_000);
    assert.ok(first);
    assert.equal(first.bond.interactions, 1);
    assert.equal(social.interact('pet-1', 'pet-2', 'play', 5_000), undefined);
    const second = social.interact('pet-2', 'pet-1', 'play', 12_000);
    assert.ok(second);
    assert.equal(second.bond.interactions, 2);
    assert.ok(second.bond.points > first.bond.points);
    const restored = new PetSocialSystem(social.snapshot(), 10_000);
    assert.deepEqual(restored.getBond('pet-1', 'pet-2'), social.getBond('pet-1', 'pet-2'));
});

test('daily mission completion bonus is awarded once', () => {
    const { DailyMissionTracker } = require('../dist');
    const definitions = [
        { id: 'hello', name: 'Hello', description: 'Hello', event: 'hello', target: 1, rewardCoins: 2 },
        { id: 'social', name: 'Social', description: 'Social', event: 'social', target: 1, rewardCoins: 3 },
    ];
    const tracker = new DailyMissionTracker(definitions, '2026-07-26', undefined, 2);
    tracker.advance('hello');
    tracker.advance('social');
    assert.equal(tracker.isDailySetComplete(), true);
    assert.equal(tracker.claimCompletionBonus(7), 7);
    assert.equal(tracker.claimCompletionBonus(7), 0);
    const restored = new DailyMissionTracker(definitions, '2026-07-26', tracker.snapshot(), 2);
    assert.equal(restored.isBonusClaimed(), true);
    assert.equal(restored.claimCompletionBonus(7), 0);
});

test('social walk and rest are temporary pet interactions', () => {
    const engine = new GxPetsEngine({
        world: new World(400, 600, 16),
        species: createBuiltInSpeciesCatalog(),
        random: new SeededRandomSource(102),
    });
    const first = engine.spawn({ speciesId: 'dog', color: 'akita', name: 'A', x: 40 });
    const second = engine.spawn({ speciesId: 'dog', color: 'brown', name: 'B', x: 80 });
    first.makeFriendsWith(second);
    second.makeFriendsWith(first);
    assert.equal(first.startSocialWalk(engine.world, true), true);
    assert.equal(first.state, 'run-right');
    assert.equal(second.chaseFriend(), true);
    assert.equal(second.state, 'chase-friend');
    for (let index = 0; index < 1000 && second.state === 'chase-friend'; index += 1) engine.update(16.67);
    assert.notEqual(second.state, 'idle-with-ball');
    assert.equal(first.startSocialRest(engine.world), true);
    assert.equal(first.state, 'lie');
});
