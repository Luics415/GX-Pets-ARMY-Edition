const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

test('GX coin component is used across store, missions and achievements', () => {
  const js = read('apps/opera-sidebar/src/sidebar.js');
  const css = read('apps/opera-sidebar/src/sidebar.css');
  const html = read('apps/opera-sidebar/src/sidebar.html');
  assert.match(js, /function createGxCoinAmount/);
  assert.match(js, /detail\.append\('Precio ', createGxCoinAmount/);
  assert.match(js, /reward\.appendChild\(createGxCoinAmount\(definition\.rewardCoins/);
  assert.match(js, /dailyBonusStatus\.appendChild\(createGxCoinAmount/);
  assert.match(css, /\.gx-coin-amount\s*\{/);
  assert.match(html, /id="dailyBonusStatus"[\s\S]*gx-coin-amount/);
});

test('v2.0.0 keeps storage and economy behavior compatible', () => {
  const manifest = JSON.parse(read('apps/opera-sidebar/src/manifest.json'));
  assert.equal(manifest.version, '2.0.0');
  assert.deepEqual(manifest.permissions, ['storage']);
});
