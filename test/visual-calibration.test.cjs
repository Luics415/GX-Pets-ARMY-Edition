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

test('ARMY Edition provides four detailed transparent handheld concert beacons', () => {
  for (const accessory of ['violet-beacon-v1','prism-beacon-v2','dual-orbit-v3','aurora-orbit-v4']) {
    const file = path.join(root,'apps','opera-sidebar','src','assets','hand-accessories',`${accessory}.png`);
    const data = fs.readFileSync(file);
    assert.ok(data.length > 1_000, `low-detail accessory asset: ${accessory}`);
    assert.ok(data.readUInt32BE(16) >= 45, `accessory is too narrow: ${accessory}`);
    assert.equal(data.readUInt32BE(20),96);
  }
});

test('ARMY Edition keeps all six approved mini-disc bitmap designs', () => {
  for (const disc of ['violet-moon','pink-dawn','starlight','spring-leaf','violet-city','pearl-aurora']) {
    const file = path.join(root,'apps','opera-sidebar','src','assets','discs',`${disc}.png`);
    const data = fs.readFileSync(file);
    assert.equal(data.readUInt32BE(16),128);
    assert.equal(data.readUInt32BE(20),128);
  }
});

test('ARMY Edition adds one park ambience disc and ten transparent unlockable song discs', () => {
  const ambient = fs.readFileSync(path.join(root,'apps','opera-sidebar','src','assets','discs','ambient-park.png'));
  assert.equal(ambient.readUInt32BE(16),128);
  assert.equal(ambient.readUInt32BE(20),128);
  assert.equal(ambient[25],6);
  for (const disc of ['anpanman','21st-century-girl','coffee','home','wings','mikrokosmos','make-it-right','two-three','house-of-cards','hooligan']) {
    const file = path.join(root,'apps','opera-sidebar','src','assets','discs','unlockable',`${disc}.png`);
    const data = fs.readFileSync(file);
    assert.ok(data.length > 20_000, `low-detail song disc: ${disc}`);
    assert.equal(data.readUInt32BE(16),128);
    assert.equal(data.readUInt32BE(20),128);
    assert.equal(data[25],6);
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
