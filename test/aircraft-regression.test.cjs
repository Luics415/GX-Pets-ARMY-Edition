const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

test('1.0 aircraft regression points toward its left-to-right flight path', () => {
  const css = read('apps/opera-sidebar/src/sidebar.css');
  assert.match(css, /--gx-aircraft-direction:\s*right/);
  assert.match(css, /clip-path:\s*polygon\(0 24%, 70% 24%, 100% 50%, 70% 76%, 0 76%, 8% 50%\)/);
  assert.match(css, /\.rooftop-world__plane-trail\s*\{[\s\S]*?left:\s*0/);
  assert.match(css, /@keyframes rooftop-plane-pass[\s\S]*?translateX\(470px\)/);
});

test('1.0 health report uses the current release channel instead of RC1', () => {
  const background = read('apps/opera-sidebar/src/background.js');
  assert.match(background, /const RELEASE_CHANNEL = 'stable'/);
  assert.match(background, /channel:\s*RELEASE_CHANNEL/);
  assert.doesNotMatch(background, /channel:\s*'rc1'/);
});
