const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const source = path.join(root, 'apps', 'opera-sidebar', 'src');
const read = (name) => fs.readFileSync(path.join(source, name), 'utf8');

test('iOS web app declares an installable standalone manifest', () => {
  const manifest = JSON.parse(read('web-app-manifest.json'));
  const html = read('sidebar.html');
  assert.equal(manifest.name, 'GX-Pets-ARMY-Edition');
  assert.equal(manifest.display, 'standalone');
  assert.match(html, /rel="manifest" href="web-app-manifest\.json"/);
  assert.match(html, /apple-mobile-web-app-capable/);
  for (const size of [180, 192, 512]) {
    assert.ok(fs.existsSync(path.join(source, 'icons', `icon-${size}.png`)));
  }
});

test('service worker keeps the shell offline without caching unlockable recordings', () => {
  const worker = read('service-worker.js');
  assert.match(worker, /CACHE_VERSION = 'gx-pets-army-shell-v2\.0\.0-r5'/);
  assert.match(worker, /caches\.open/);
  assert.match(worker, /assets\/audio\/unlockable/);
});

test('private music vault uses IndexedDB and local object URLs', () => {
  const html = read('sidebar.html');
  const script = read('sidebar.js');
  assert.match(html, /id="privateMusicInput"[^>]+multiple/);
  assert.match(script, /indexedDB\.open\(MUSIC_VAULT_DB/);
  assert.match(script, /URL\.createObjectURL\(record\.blob\)/);
  assert.match(script, /navigator\.storage\?\.persist/);
  assert.doesNotMatch(read('web-app-manifest.json'), /unlockable\/.*\.mp3/);
});

test('private music vault accepts eleven tracks without changing the ten approved discs', () => {
  const html = read('sidebar.html');
  const script = read('sidebar.js');
  const css = read('sidebar.css');

  assert.match(html, /0\/11 guardadas/);
  assert.match(html, /seleccionar las 11 canciones/);
  assert.match(script, /const PRIVATE_MUSIC_CAPACITY = 11/);
  assert.match(script, /const PERSONAL_MUSIC_KEY = 'personal-eleven'/);
  assert.match(script, /return aliases\[normalized\] \|\| PERSONAL_MUSIC_KEY/);
  assert.match(script, /key === PERSONAL_MUSIC_KEY \? privateMusicRecords\.has\(key\)/);
  assert.match(css, /data-disc="personal-eleven"/);
});
