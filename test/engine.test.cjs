const test = require('node:test');
const assert = require('node:assert/strict');
const {
    GxPetsEngine,
    SeededRandomSource,
    World,
    createBuiltInSpeciesCatalog,
} = require('../dist');

test('catalog excludes the retired cat slot and keeps the remaining species', () => {
    const catalog = createBuiltInSpeciesCatalog();
    assert.equal(catalog.list().length, 25);
    assert.equal(catalog.has('cat'), false);
    assert.ok(catalog.has('squirrel'));
    assert.ok(catalog.has('rubber-duck'));
});

test('headless engine spawns, updates, saves and restores a pet', () => {
    const world = new World(400, 600, 16, 12);
    const engine = new GxPetsEngine({
        world,
        species: createBuiltInSpeciesCatalog(),
        random: new SeededRandomSource(7),
    });
    const pet = engine.spawn({
        speciesId: 'dog',
        color: 'black',
        size: 'medium',
        name: 'Pixel',
        x: 20,
    });
    assert.equal(pet.state, 'sit-idle');
    engine.update(5100);
    assert.notEqual(pet.state, 'sit-idle');

    const snapshot = engine.save();
    const second = new GxPetsEngine({
        world: new World(400, 600, 16, 12),
        species: createBuiltInSpeciesCatalog(),
        random: new SeededRandomSource(7),
    });
    second.restore(snapshot);
    assert.equal(second.pets.length, 1);
    assert.equal(second.pets[0].name, 'Pixel');
    assert.equal(second.pets[0].color, 'black');
});

test('invalid color is rejected', () => {
    const engine = new GxPetsEngine({
        world: new World(400, 600),
        species: createBuiltInSpeciesCatalog(),
        random: new SeededRandomSource(1),
    });
    assert.throws(() => engine.spawn({ speciesId: 'dog', color: 'green' }), /invalid/);
});

test('every built-in species can run headlessly without an invalid transition', () => {
    const catalog = createBuiltInSpeciesCatalog();
    for (const [index, definition] of catalog.list().entries()) {
        const engine = new GxPetsEngine({
            world: new World(500, 700, 20, 12),
            species: catalog,
            random: new SeededRandomSource(1000 + index),
        });
        engine.spawn({
            speciesId: definition.id,
            color: definition.colors[0],
            name: `test-${definition.id}`,
            x: 40,
        });
        for (let tick = 0; tick < 3000; tick += 1) engine.update(100);
        const snapshot = engine.renderSnapshots()[0];
        assert.equal(snapshot.speciesId, definition.id);
        assert.ok(Number.isFinite(snapshot.x));
        assert.ok(Number.isFinite(snapshot.bottom));
    }
});

test('every declared species/color combination can be spawned', () => {
    const catalog = createBuiltInSpeciesCatalog();
    let seed = 5000;
    for (const definition of catalog.list()) {
        for (const color of definition.colors) {
            const engine = new GxPetsEngine({
                world: new World(500, 700, 20),
                species: catalog,
                random: new SeededRandomSource(seed++),
            });
            const pet = engine.spawn({ speciesId: definition.id, color, name: 'color-test' });
            assert.equal(pet.color, color);
        }
    }
});

test('restoring explicit pet ids advances the automatic id counter', () => {
    const catalog = createBuiltInSpeciesCatalog();
    const engine = new GxPetsEngine({
        world: new World(400, 600, 16),
        species: catalog,
        random: new SeededRandomSource(77),
    });
    engine.restore({
        version: 1,
        pets: [{
            id: 'pet-4',
            name: 'Recovered',
            speciesId: 'dog',
            color: 'akita',
            size: 'medium',
            x: 20,
            bottom: 16,
            state: 'sit-idle',
        }],
    });
    const added = engine.spawn({ speciesId: 'dog', color: 'black', name: 'New' });
    assert.equal(added.id, 'pet-5');
});

test('temporary interaction states are not persisted', () => {
    const catalog = createBuiltInSpeciesCatalog();
    const engine = new GxPetsEngine({
        world: new World(400, 600, 16),
        species: catalog,
        random: new SeededRandomSource(88),
    });
    const pet = engine.spawn({ speciesId: 'dog', color: 'akita', name: 'Tabs', x: 10 });
    engine.setVirtualTarget({ kind: 'tab', x: 300, bottom: 16, active: true }, pet.id);
    assert.equal(pet.state, 'chase-tab');
    assert.notEqual(engine.save().pets[0].state, 'chase-tab');
});

test('larger visual sizes are used for the Opera sidebar', () => {
    const catalog = createBuiltInSpeciesCatalog();
    const engine = new GxPetsEngine({
        world: new World(500, 700, 20),
        species: catalog,
        random: new SeededRandomSource(99),
    });
    assert.equal(engine.spawn({ speciesId: 'dog', color: 'akita', size: 'small' }).width, 68);
    assert.equal(engine.spawn({ speciesId: 'dog', color: 'black', size: 'medium' }).width, 100);
    assert.equal(engine.spawn({ speciesId: 'dog', color: 'white', size: 'large' }).width, 150);
});

test('all pets can react to one notification target', () => {
    const engine = new GxPetsEngine({
        world: new World(500, 700, 20),
        species: createBuiltInSpeciesCatalog(),
        random: new SeededRandomSource(101),
    });
    const first = engine.spawn({ speciesId: 'dog', color: 'akita', x: 20 });
    const second = engine.spawn({ speciesId: 'dog', color: 'black', x: 300 });
    const count = engine.setVirtualTargetForAll({
        kind: 'notification', x: 250, bottom: 20, active: true,
    });
    assert.equal(count, 2);
    assert.equal(first.state, 'catch-notification');
    assert.equal(second.state, 'catch-notification');
});

test('a click greeting can interrupt cursor following', () => {
    const world = new World(500, 700, 20);
    const engine = new GxPetsEngine({
        world,
        species: createBuiltInSpeciesCatalog(),
        random: new SeededRandomSource(102),
    });
    const pet = engine.spawn({ speciesId: 'dog', color: 'akita', x: 20 });
    engine.setVirtualTarget({ kind: 'cursor', x: 300, bottom: 20, active: true }, pet.id);
    assert.equal(pet.state, 'follow-cursor');
    assert.equal(pet.swipe(world, engine.events), true);
    assert.equal(pet.state, 'swipe');
});

test('ball cannot be caught before its launch grace period ends', () => {
    const world = new World(500, 700, 20);
    const engine = new GxPetsEngine({
        world,
        species: createBuiltInSpeciesCatalog(),
        random: new SeededRandomSource(103),
    });
    const pet = engine.spawn({ speciesId: 'dog', color: 'akita', x: 20, bottom: 20 });
    world.ball = {
        x: 30, bottom: 30, radius: 7, velocityX: 0, velocityY: 0,
        paused: false, visible: true, catchableAfterMs: 500,
    };
    assert.equal(pet.chaseBall(world), true);
    engine.update(100);
    assert.equal(world.ball.visible, true);
    world.ball.catchableAfterMs = 0;
    engine.update(100);
    assert.equal(world.ball.visible, false);
});


test('retired cat species cannot be spawned', () => {
    const engine = new GxPetsEngine({
        world: new World(500, 700, 20),
        species: createBuiltInSpeciesCatalog(),
        random: new SeededRandomSource(104),
    });
    assert.throws(() => engine.spawn({ speciesId: 'cat', color: 'orange' }), /Unknown species/);
});

test('pets that lose the ball do not pretend to hold it', () => {
    const world = new World(500, 700, 20);
    const engine = new GxPetsEngine({
        world,
        species: createBuiltInSpeciesCatalog(),
        random: new SeededRandomSource(105),
    });
    const first = engine.spawn({ speciesId: 'dog', color: 'black', x: 20, bottom: 20 });
    const second = engine.spawn({ speciesId: 'dog', color: 'white', x: 250, bottom: 20 });
    world.ball = {
        x: 40, bottom: 25, radius: 7, velocityX: 0, velocityY: 0,
        paused: false, visible: true, catchableAfterMs: 0,
    };
    assert.equal(first.chaseBall(world), true);
    assert.equal(second.chaseBall(world), true);
    engine.update(100);
    assert.equal(first.state, 'idle-with-ball');
    engine.update(100);
    assert.notEqual(second.state, 'idle-with-ball');
});
