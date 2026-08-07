const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

test('1.0 manifest freezes stable version and mandatory permissions', () => {
  const manifest = JSON.parse(read('apps/opera-sidebar/src/manifest.json'));
  assert.equal(manifest.version, '2.0.0');
  assert.equal(manifest.name, 'GX-Pets-ARMY-Edition');
  assert.deepEqual(manifest.permissions, ['storage']);
});

test('1.0 exposes session health in sidebar and external diagnostics', () => {
  const html = read('apps/opera-sidebar/src/sidebar.html');
  const diagnostics = read('apps/opera-sidebar/src/diagnostics.html');
  for (const id of ['runHealthCheckButton','releaseHealthBadge','assetHealthBadge']) assert.match(html, new RegExp(`id="${id}"`));
  for (const id of ['healthCheckButton','uncleanSessions','assetFailures']) assert.match(diagnostics, new RegExp(`id="${id}"`));
});

test('1.0 records clean sessions and can recover invalid state from safety backup', () => {
  const background = read('apps/opera-sidebar/src/background.js');
  for (const token of ['GX_PANEL_SESSION_START','GX_PANEL_SESSION_END','GX_RECOVER_INVALID_PRODUCT_STATE','GX_RUN_RC1_HEALTH_CHECK']) {
    assert.match(background, new RegExp(token));
  }
  assert.match(background, /possibleUncleanSessions/);
});

test('1.0 diagnostics include renderer asset failures and long-session metrics', () => {
  const sidebar = read('apps/opera-sidebar/src/sidebar.js');
  const renderer = read('src/renderer/dom-gif-renderer.ts');
  assert.match(sidebar, /sessionWorstFrameMs/);
  assert.match(sidebar, /sessionStallCount/);
  assert.match(sidebar, /renderer\.getDiagnostics/);
  assert.match(renderer, /getDiagnostics\(\): DomGifRendererDiagnostics/);
});

test('1.0 release documents and soak test are present', () => {
  for (const file of ['scripts/soak-test.cjs','apps/opera-sidebar/src/TESTING.md','apps/opera-sidebar/src/KNOWN-ISSUES.md','apps/opera-sidebar/src/RELEASE-NOTES.md']) {
    assert.ok(fs.existsSync(path.join(root, file)), file);
  }
});
