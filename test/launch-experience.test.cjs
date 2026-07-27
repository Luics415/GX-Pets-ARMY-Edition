const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createBuiltInSpeciesCatalog } = require('../dist');

const root = path.resolve(__dirname, '..');
const source = path.join(root, 'apps', 'opera-sidebar', 'src');
const read = (name) => fs.readFileSync(path.join(source, name), 'utf8');

test('v0.14.0 removes the cat from catalog, visual build and distributed assets', () => {
  const catalog = createBuiltInSpeciesCatalog();
  assert.equal(catalog.has('cat'), false);
  assert.equal(fs.existsSync(path.join(source, 'assets', 'pets', 'cat')), false);
  const build = fs.readFileSync(path.join(root, 'scripts', 'build-opera-prototype.mjs'), 'utf8');
  const visualBlock = build.slice(build.indexOf('const visualSpecies'), build.indexOf('const requiredAnimations'));
  assert.doesNotMatch(visualBlock, /['"]cat['"]/);
  assert.doesNotMatch(build, /GX-CAT-ASSETS|generate-gx-cat-assets/);
});

test('v0.14.0 exposes a keyboard-friendly first-run configuration card', () => {
  const html = read('sidebar.html');
  const css = read('sidebar.css');
  const js = read('sidebar.js');
  for (const id of [
    'onboarding', 'onboardingSpeciesSelect', 'onboardingColorSelect',
    'onboardingNameInput', 'onboardingRandomNameButton', 'onboardingSizeSelect',
    'onboardingPerformanceSelect', 'onboardingCursorToggle', 'onboardingStartButton',
    'reopenOnboardingButton',
  ]) {
    assert.match(html, new RegExp(`id="${id}"`));
    assert.match(js, new RegExp(id));
  }
  assert.match(html, /aria-modal="true"/);
  assert.match(css, /\.onboarding\.is-open/);
  assert.match(css, /onboarding\[data-required="true"\]/);
});

test('v0.14.0 migrates historical cat saves to dog without dropping pet identity', () => {
  const js = read('sidebar.js');
  const start = js.indexOf('function migrateRemovedSpeciesPet');
  const end = js.indexOf('function randomNameForSpecies', start);
  const migration = js.slice(start, end);
  assert.match(migration, /saved\.speciesId !== 'cat'/);
  assert.match(migration, /speciesId: 'dog'/);
  assert.match(migration, /\.\.\.saved/);
  assert.match(migration, /hatId: undefined/);
  assert.match(js, /productState\.snapshot\.pets\.map\(migrateRemovedSpeciesPet\)/);
});

test('existing users skip onboarding while clean installs require it', () => {
  const js = read('sidebar.js');
  assert.match(js, /onboardingComplete: false/);
  assert.match(js, /typeof productState\.settings\?\.onboardingComplete !== 'boolean'\) settings\.onboardingComplete = true/);
  assert.match(js, /if \(!settings\.onboardingComplete\) openOnboarding\(true\)/);
  assert.match(js, /version: 7/);
});

test('the onboarding applies visual performance presets without changing game systems', () => {
  const js = read('sidebar.js');
  const start = js.indexOf('function applyOnboardingSelection');
  const end = js.indexOf('function normalizeCustomizerSettings', start);
  const body = js.slice(start, end);
  assert.match(body, /ambientIntensity = preset === 'quality'/);
  assert.match(body, /reducedMotion = preset === 'calm'/);
  assert.match(body, /cursorFollow = elements\.onboardingCursorToggle\.checked/);
  assert.doesNotMatch(body, /new GX\.PlayerProfile|new GX\.DailyMissionTracker|profile =/);
});
