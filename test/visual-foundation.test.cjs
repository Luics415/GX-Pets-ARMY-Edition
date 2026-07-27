const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const source = path.resolve(__dirname, '..', 'apps', 'opera-sidebar', 'src');

function read(name) {
  return fs.readFileSync(path.join(source, name), 'utf8');
}

test('v0.11.0 exposes scene profiles and a protected cozy-room layer', () => {
  const html = read('sidebar.html');
  const js = read('sidebar.js');
  const css = read('sidebar.css');

  for (const id of ['sceneProfileCard', 'sceneProfileBadge', 'sceneProfileTitle', 'sceneProfileDescription']) {
    assert.match(html, new RegExp(`id="${id}"`));
    assert.match(js, new RegExp(id));
  }
  assert.match(js, /const SCENE_PROFILES/);
  assert.match(js, /cozy:\s*\{ id: 'interior'/);
  assert.match(js, /dataset\.sceneProfile = sceneProfile\.id/);
  assert.match(html, /class="cozy-room"/);
  assert.match(html, /cozy-room__window/);
  assert.match(css, /data-scene-profile="interior"/);
  assert.match(css, /world-art > \.weather-fx/);
});

test('cozy room renders precipitation only through its window', () => {
  const css = read('sidebar.css');
  assert.match(css, /data-scene="cozy"\]\[data-weather="rain"\] \.cozy-room__outside--rain/);
  assert.match(css, /data-scene="cozy"\]\[data-weather="snow"\] \.cozy-room__outside--snow/);
  assert.match(css, /data-scene="cozy"\]\[data-weather="fog"\] \.cozy-room__outside--fog/);
  assert.match(css, /data-scene="cozy"\]\[data-weather="storm"\] \.cozy-room__outside--flash/);
});

test('v0.11.0 uses a consistent product coin component', () => {
  const html = read('sidebar.html');
  const css = read('sidebar.css');
  assert.match(html, /class="gx-coin"/);
  assert.match(css, /\.gx-coin\s*\{/);
});
