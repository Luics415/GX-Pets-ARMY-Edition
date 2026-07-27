const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const { createBuiltInSpeciesCatalog } = require(path.join(root, 'dist', 'index.js'));

test('crab exposes RC2 color variants', () => {
  const species = createBuiltInSpeciesCatalog().get('crab');
  assert.ok(species, 'crab species should exist');
  assert.deepEqual(species.colors, ['red', 'blue', 'purple', 'orange', 'pink', 'mint']);
});

test('crab assets include lie coverage for every RC2 color', () => {
  const assetDir = path.join(root, 'apps', 'opera-sidebar', 'src', 'assets', 'pets', 'crab');
  for (const color of ['red', 'blue', 'purple', 'orange', 'pink', 'mint']) {
    assert.ok(fs.existsSync(path.join(assetDir, `${color}_lie_8fps.gif`)), `missing lie asset for ${color}`);
  }
});

test('crab hat overlays exist for all hats', () => {
  const hatsDir = path.join(root, 'apps', 'opera-sidebar', 'src', 'assets', 'hats');
  for (const hat of ['party', 'crown', 'wizard', 'cap', 'headphones']) {
    assert.ok(fs.existsSync(path.join(hatsDir, hat, 'crab_idle.png')), `missing crab idle overlay for ${hat}`);
    assert.ok(fs.existsSync(path.join(hatsDir, hat, 'crab_lie.png')), `missing crab lie overlay for ${hat}`);
  }
});
