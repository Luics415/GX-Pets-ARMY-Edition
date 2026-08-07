const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

test('1.0 preserves calibrated crab hats on a 150x90 species canvas', () => {
  for (const hat of ['party','crown','wizard','cap','headphones']) {
    for (const anim of ['idle','lie','run','swipe','walk','walk_fast','with_ball']) {
      const file = path.join(root,'apps','opera-sidebar','src','assets','hats',hat,`crab_${anim}.png`);
      const data = fs.readFileSync(file);
      assert.equal(data.readUInt32BE(16),150);
      assert.equal(data.readUInt32BE(20),90);
    }
  }
});

test('ARMY Edition provides four original concert beacons for dog and crab animations', () => {
  const hats = ['violet-beacon-v1','prism-beacon-v2','dual-orbit-v3','aurora-orbit-v4'];
  const animations = ['idle','walk','walk_fast','with_ball','swipe','run','lie'];
  for (const hat of hats) {
    for (const species of ['dog','crab']) {
      for (const animation of animations) {
        const file = path.join(root,'apps','opera-sidebar','src','assets','hats',hat,`${species}_${animation}.png`);
        assert.ok(fs.existsSync(file), `missing ${hat} overlay for ${species} ${animation}`);
      }
    }
  }
});

test('1.0 rooftop varies aircraft by day phase, weather and performance', () => {
  const css = read('apps/opera-sidebar/src/sidebar.css');
  assert.match(css,/rooftop-plane-pass-night/);
  assert.match(css,/data-weather="storm"\] \.rooftop-world__plane/);
  assert.match(css,/data-weather="fog"\] \.rooftop-world__plane/);
  assert.match(css,/data-runtime-performance="constrained"\] \.rooftop-world__plane/);
  assert.match(css,/rooftop-window-near/);
});

test('1.0 visual audit script and manual checklist are included', () => {
  for (const file of ['scripts/visual-audit.cjs','apps/opera-sidebar/src/TESTING.md','apps/opera-sidebar/src/RELEASE-NOTES.md']) {
    assert.ok(fs.existsSync(path.join(root,file)),file);
  }
});
