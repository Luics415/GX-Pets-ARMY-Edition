const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

test('manifest keeps mandatory permissions minimal for v2.0.0', () => {
  const manifest = JSON.parse(read('apps/opera-sidebar/src/manifest.json'));
  assert.equal(manifest.version, '2.0.0');
  assert.deepEqual(manifest.permissions, ['storage']);
  assert.ok(manifest.optional_permissions.includes('tabs'));
});

test('system panel exposes accessibility and launch controls', () => {
  const html = read('apps/opera-sidebar/src/sidebar.html');
  for (const id of ['uiScaleSelect','highContrastToggle','pauseWhenHiddenToggle','adaptivePerformanceToggle','openDiagnosticsButton','saveNowButton']) {
    assert.match(html, new RegExp(`id="${id}"`));
  }
  assert.match(html, /role="tablist"/);
  assert.match(html, /role="tabpanel"/);
});

test('runtime pauses when hidden and adaptive mode only affects decoration', () => {
  const js = read('apps/opera-sidebar/src/sidebar.js');
  const css = read('apps/opera-sidebar/src/sidebar.css');
  assert.match(js, /document\.visibilityState === 'hidden' && settings\.pauseWhenHidden/);
  assert.match(js, /sampleRuntimePerformance/);
  assert.match(css, /data-runtime-performance="constrained"/);
  assert.doesNotMatch(css, /data-runtime-performance="constrained"[^}]*\.gx-pet\s*\{/s);
});

test('release backup has checksum and safety restore path', () => {
  const background = read('apps/opera-sidebar/src/background.js');
  const diagnostics = read('apps/opera-sidebar/src/diagnostics.js');
  assert.match(background, /gxPetsSafetyBackupV1/);
  assert.match(background, /checksum/);
  assert.match(background, /GX_RESTORE_SAFETY_BACKUP/);
  assert.match(diagnostics, /5 \* 1024 \* 1024/);
});

test('release documentation is present', () => {
  for (const file of ['apps/opera-sidebar/src/PRIVACY.md','apps/opera-sidebar/src/RELEASE-NOTES.md','apps/opera-sidebar/src/TESTING.md']) {
    assert.ok(fs.existsSync(path.join(root, file)), file);
  }
});
