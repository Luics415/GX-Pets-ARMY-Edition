const test = require('node:test');
const assert = require('node:assert/strict');
const { createBuiltInSpeciesCatalog } = require('../dist');

const VISUAL_SPECIES = {
    dog: ['black', 'brown', 'white', 'red', 'akita'],
    clippy: ['black', 'brown', 'green', 'yellow'],
    cockatiel: ['gray', 'brown'],
    crab: ['red', 'blue', 'purple', 'orange', 'pink', 'mint'],
    mod: ['purple'],
    rocky: ['gray'],
    'rubber-duck': ['yellow'],
    snake: ['green'],
    zappy: ['yellow'],
};

test('Opera visual catalog exposes the nine bundled species and colors', () => {
    const catalog = createBuiltInSpeciesCatalog();
    for (const [speciesId, colors] of Object.entries(VISUAL_SPECIES)) {
        assert.equal(catalog.has(speciesId), true, `missing ${speciesId}`);
        const definition = catalog.get(speciesId);
        assert.deepEqual([...definition.colors], colors);
        assert.ok(definition.emoji.length > 0);
        assert.ok(definition.names.length > 0);
    }
});
