const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const source = path.resolve(__dirname, '..', 'apps', 'opera-sidebar', 'src');
const read = (name) => fs.readFileSync(path.join(source, name), 'utf8');

test('v0.11.1 uses a Windows-compatible petting icon and explicit emoji fallback fonts', () => {
  const html = read('sidebar.html');
  const css = read('sidebar.css');
  assert.match(html, /data-care-action="pet"><span class="emoji-icon">✋<\/span>/);
  assert.doesNotMatch(html, /🫳/);
  assert.match(css, /"Segoe UI Emoji"/);
});

test('v0.11.1 styles opened select lists with the GX dark palette', () => {
  const css = read('sidebar.css');
  assert.match(css, /select\s*\{[\s\S]*?color-scheme:\s*dark/);
  assert.match(css, /select option,[\s\S]*?select optgroup\s*\{[\s\S]*?background:\s*var\(--gx-control-bg\)/);
  assert.match(css, /select option:checked/);
});

test('v0.11.1 keeps the scene and stable product systems untouched', () => {
  const html = read('sidebar.html');
  const js = read('sidebar.js');
  assert.match(html, /Opera GX Sidebar v2\.0\.0/);
  assert.match(html, /class="cozy-room"/);
  assert.match(js, /version: 7/);
  assert.match(js, /function applyEnvironmentVisuals/);
});
