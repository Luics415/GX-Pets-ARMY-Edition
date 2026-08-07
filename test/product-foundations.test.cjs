const test = require('node:test');
const assert = require('node:assert/strict');
const {
    GxPetsEngine,
    PlayerProfile,
    SeededRandomSource,
    ShopCatalog,
    World,
    createBuiltInSpeciesCatalog,
    createGxModCompanionManifest,
    determineDayPhase,
    determineSeason,
} = require('../dist');

test('environment derives day phases and seasons for both hemispheres', () => {
    assert.equal(determineDayPhase(6), 'dawn');
    assert.equal(determineDayPhase(13), 'day');
    assert.equal(determineDayPhase(19), 'dusk');
    assert.equal(determineDayPhase(23), 'night');
    assert.equal(determineSeason(0, 'north'), 'winter');
    assert.equal(determineSeason(0, 'south'), 'summer');
});

test('coins, inventory and shop purchases are transactional', () => {
    const profile = new PlayerProfile();
    profile.earn(100);
    const shop = new ShopCatalog([{
        id: 'hat-wizard',
        name: 'Wizard Hat',
        price: 75,
        slot: 'hat',
        assetKey: 'wizard',
    }]);
    assert.equal(shop.purchase(profile, 'hat-wizard'), true);
    assert.equal(profile.coins, 25);
    assert.equal(profile.owns('hat-wizard'), true);
    assert.equal(shop.purchase(profile, 'hat-wizard'), true);
    assert.equal(profile.coins, 25);
});

test('cosmetics survive an engine save and restore', () => {
    const engine = new GxPetsEngine({
        world: new World(400, 600, 16),
        species: createBuiltInSpeciesCatalog(),
        random: new SeededRandomSource(11),
    });
    const pet = engine.spawn({ speciesId: 'dog', color: 'red', name: 'Pixel' });
    engine.equipCosmetic(pet.id, 'hat', 'hat-wizard');
    engine.equipCosmetic(pet.id, 'hand', 'violet-beacon-v1');
    const snapshot = engine.save();

    const restored = new GxPetsEngine({
        world: new World(400, 600, 16),
        species: createBuiltInSpeciesCatalog(),
        random: new SeededRandomSource(12),
    });
    restored.restore(snapshot);
    assert.equal(restored.renderSnapshots()[0].cosmetics.hatId, 'hat-wizard');
    assert.equal(restored.renderSnapshots()[0].cosmetics.handId, 'violet-beacon-v1');
});

test('a pet can follow and catch a virtual cursor target', () => {
    const engine = new GxPetsEngine({
        world: new World(400, 600, 16),
        species: createBuiltInSpeciesCatalog(),
        random: new SeededRandomSource(21),
    });
    const pet = engine.spawn({
        speciesId: 'dog',
        color: 'black',
        name: 'Cursor',
        x: 10,
    });
    let caught = false;
    engine.events.on('virtualTargetCaught', ({ kind }) => {
        if (kind === 'cursor') caught = true;
    });
    assert.equal(engine.setVirtualTarget({
        kind: 'cursor',
        x: 120,
        bottom: 16,
        active: true,
    }, pet.id), true);
    for (let i = 0; i < 300 && !caught; i += 1) engine.update(16.67);
    assert.equal(caught, true);
});

test('cursor target remains active after the pet reaches it', () => {
    const engine = new GxPetsEngine({
        world: new World(400, 600, 16),
        species: createBuiltInSpeciesCatalog(),
        random: new SeededRandomSource(22),
    });
    const pet = engine.spawn({
        speciesId: 'dog',
        color: 'black',
        name: 'Pointer',
        x: 10,
    });
    engine.setVirtualTarget({
        kind: 'cursor',
        x: 120,
        bottom: 16,
        active: true,
    }, pet.id);
    for (let i = 0; i < 300 && pet.state === 'follow-cursor'; i += 1) engine.update(16.67);
    assert.equal(engine.world.getTarget('cursor').active, true);
    assert.notEqual(pet.state, 'follow-cursor');
});

test('GX mod companion manifest remains separate from extension runtime', () => {
    const manifest = createGxModCompanionManifest({
        name: 'GX Pets Companion',
        description: 'Sounds and theme for GX Pets',
        author: 'GX Pets',
        version: '0.1.0',
        backgroundMusic: ['audio/day.ogg', 'audio/night.ogg'],
    });
    assert.equal(manifest.manifest_version, 3);
    assert.deepEqual(manifest.mod.background_music, ['audio/day.ogg', 'audio/night.ogg']);
});

test('breeding is an optional external system with bond and cooldown rules', () => {
    const {
        BondAndBreedingSystem,
    } = require('../dist');
    const catalog = createBuiltInSpeciesCatalog();
    const engine = new GxPetsEngine({
        world: new World(400, 600, 16),
        species: catalog,
        random: new SeededRandomSource(30),
    });
    const first = engine.spawn({ speciesId: 'dog', color: 'black', name: 'A', x: 50 });
    const second = engine.spawn({ speciesId: 'dog', color: 'red', name: 'B', x: 70 });
    const breeding = new BondAndBreedingSystem(catalog, new SeededRandomSource(31), [{
        parentSpecies: ['dog', 'dog'],
        childSpecies: 'dog',
        minimumBond: 10,
        cooldownMs: 1000,
        inheritColor: true,
    }]);
    assert.equal(breeding.tryCreateOffspring(first, second, 1000), undefined);
    breeding.addBond(first.id, second.id, 10);
    const result = breeding.tryCreateOffspring(first, second, 1000);
    assert.ok(result);
    assert.equal(result.spawn.speciesId, 'dog');
    assert.ok(['black', 'red'].includes(result.spawn.color));
    assert.equal(breeding.tryCreateOffspring(first, second, 1500), undefined);
});

test('manual weather provider does not require location access', async () => {
    const { ManualWeatherProvider } = require('../dist');
    const provider = new ManualWeatherProvider({ kind: 'rain', temperatureC: 18 });
    const weather = await provider.getCurrent({});
    assert.equal(weather.kind, 'rain');
    assert.equal(weather.source, 'manual');
});

test('achievement rewards are granted once when the target is reached', () => {
    const { AchievementCatalog } = require('../dist');
    const profile = new PlayerProfile();
    const achievements = new AchievementCatalog([{
        id: 'ball-player',
        name: 'Ball Player',
        description: 'Catch two balls.',
        target: 2,
        rewardCoins: 10,
        icon: '🎾',
    }]);
    const first = achievements.advance(profile, 'ball-player', 1);
    assert.equal(first.unlocked, false);
    assert.equal(profile.coins, 0);
    const second = achievements.advance(profile, 'ball-player', 1);
    assert.equal(second.unlocked, true);
    assert.equal(profile.coins, 10);
    const third = achievements.advance(profile, 'ball-player', 1);
    assert.equal(third.unlocked, false);
    assert.equal(profile.coins, 10);
});

test('pet care meters decay, actions respect cooldowns and snapshots restore', () => {
    const { PetCareSystem } = require('../dist');
    const care = new PetCareSystem();
    const initial = care.get('pet-1', 1_000);
    assert.equal(initial.happiness, 72);
    const fed = care.perform('pet-1', 'feed', 2_000);
    assert.equal(fed.applied, true);
    assert.ok(fed.entry.energy > initial.energy);
    const blocked = care.perform('pet-1', 'feed', 3_000);
    assert.equal(blocked.applied, false);
    const later = care.get('pet-1', 3_602_000);
    assert.ok(later.energy < fed.entry.energy);
    const restored = new PetCareSystem(care.snapshot(3_602_000));
    assert.deepEqual(restored.get('pet-1', 3_602_000), later);
});

test('daily missions rotate by date, complete and reward only once', () => {
    const { DailyMissionTracker } = require('../dist');
    const definitions = [
        { id: 'hello', name: 'Hello', description: 'Say hello', event: 'hello', target: 2, rewardCoins: 5 },
        { id: 'ball', name: 'Ball', description: 'Catch ball', event: 'ball', target: 1, rewardCoins: 8 },
        { id: 'care', name: 'Care', description: 'Care', event: 'care', target: 1, rewardCoins: 4 },
    ];
    const tracker = new DailyMissionTracker(definitions, '2026-07-26', undefined, 3);
    tracker.advance('hello', 1, new Date('2026-07-26T10:00:00Z'));
    const updates = tracker.advance('hello', 1, new Date('2026-07-26T10:01:00Z'));
    assert.equal(updates[0].completed, true);
    assert.equal(tracker.claim('hello'), 5);
    assert.equal(tracker.claim('hello'), 0);
    const snapshot = tracker.snapshot();
    const restored = new DailyMissionTracker(definitions, '2026-07-26', snapshot, 3);
    assert.equal(restored.claim('hello'), 0);
    assert.equal(restored.ensureDate('2026-07-27'), true);
    assert.ok(restored.list().every((entry) => entry.progress.current === 0));
});

test('pets can be renamed without replacing their identity or state', () => {
    const engine = new GxPetsEngine({
        world: new World(400, 600, 16),
        species: createBuiltInSpeciesCatalog(),
        random: new SeededRandomSource(90),
    });
    const pet = engine.spawn({ speciesId: 'dog', color: 'akita', name: 'Old name' });
    const state = pet.state;
    assert.equal(engine.renamePet(pet.id, '  Pixel   GX  '), true);
    assert.equal(pet.name, 'Pixel GX');
    assert.equal(pet.state, state);
    assert.equal(engine.save().pets[0].name, 'Pixel GX');
});

test('shop supports toys while preserving cosmetic purchases', () => {
    const profile = new PlayerProfile();
    profile.earn(50);
    const shop = new ShopCatalog([{ id: 'toy-yarn', name: 'Yarn', price: 20, slot: 'toy', assetKey: 'yarn' }]);
    assert.equal(shop.purchase(profile, 'toy-yarn'), true);
    assert.equal(profile.coins, 30);
    assert.equal(profile.owns('toy-yarn'), true);
});
