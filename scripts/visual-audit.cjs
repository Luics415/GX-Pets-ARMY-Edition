const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'apps', 'opera-sidebar', 'dist');
const petsRoot = path.join(dist, 'assets', 'pets');
const hatsRoot = path.join(dist, 'assets', 'hats');

const animations = {
  dog: ['idle','lie','run','swipe','walk','walk_fast','with_ball'],
  clippy: ['idle','run','swipe','walk','walk_fast','with_ball'],
  cockatiel: ['idle','run','swipe','walk','walk_fast','with_ball'],
  crab: ['idle','lie','run','swipe','walk','walk_fast','with_ball'],
  mod: ['idle','run','swipe','walk','walk_fast','with_ball'],
  rocky: ['idle','run','swipe','walk','walk_fast'],
  'rubber-duck': ['idle','run','swipe','walk','walk_fast','with_ball'],
  snake: ['idle','run','swipe','walk','walk_fast','with_ball'],
  zappy: ['idle','run','swipe','walk','walk_fast','with_ball'],
};
const colors = {
  dog: ['black','brown','white','red','akita'],
  clippy: ['black','brown','green','yellow'],
  cockatiel: ['gray','brown'],
  crab: ['red','blue','purple','orange','pink','mint'],
  mod: ['purple'],
  rocky: ['gray'],
  'rubber-duck': ['yellow'],
  snake: ['green'],
  zappy: ['yellow'],
};
const hats = ['party','crown','wizard','cap','headphones'];
const hatAnimations = ['idle','lie','run','swipe','walk','walk_fast','with_ball'];

function gifSize(file) {
  const buffer = fs.readFileSync(file);
  assert.ok(buffer.length >= 10, `invalid GIF header: ${file}`);
  const signature = buffer.subarray(0, 6).toString('ascii');
  assert.ok(signature === 'GIF87a' || signature === 'GIF89a', `not a GIF: ${file}`);
  return { width: buffer.readUInt16LE(6), height: buffer.readUInt16LE(8) };
}
function pngSize(file) {
  const buffer = fs.readFileSync(file);
  assert.ok(buffer.length >= 24, `invalid PNG header: ${file}`);
  assert.equal(buffer.subarray(1, 4).toString('ascii'), 'PNG', `not a PNG: ${file}`);
  return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
}

const report = {
  ok: true,
  version: '2.0.0',
  generatedAt: new Date().toISOString(),
  species: {},
  hats: {},
  totals: { gifFiles: 0, pngFiles: 0, species: Object.keys(colors).length, crabColors: colors.crab.length },
};

for (const [speciesId, speciesColors] of Object.entries(colors)) {
  const speciesReport = { colors: {}, animations: animations[speciesId] };
  for (const color of speciesColors) {
    const colorReport = {};
    for (const animation of animations[speciesId]) {
      const file = path.join(petsRoot, speciesId, `${color}_${animation}_8fps.gif`);
      assert.ok(fs.existsSync(file), `missing visual asset: ${file}`);
      const size = gifSize(file);
      assert.ok(size.width > 0 && size.height > 0, `invalid dimensions: ${file}`);
      colorReport[animation] = size;
      report.totals.gifFiles += 1;
    }
    speciesReport.colors[color] = colorReport;
  }
  report.species[speciesId] = speciesReport;
}
assert.equal(fs.existsSync(path.join(petsRoot, 'cat')), false, 'retired cat assets bundled');

for (const hat of hats) {
  report.hats[hat] = {};
  for (const speciesId of ['dog', 'crab']) {
    report.hats[hat][speciesId] = {};
    for (const animation of hatAnimations) {
      const file = path.join(hatsRoot, hat, `${speciesId}_${animation}.png`);
      assert.ok(fs.existsSync(file), `missing hat overlay: ${file}`);
      const size = pngSize(file);
      assert.ok(size.width > 0 && size.height > 0, `invalid hat dimensions: ${file}`);
      if (speciesId === 'crab') assert.deepEqual(size, { width: 150, height: 90 }, `crab overlay canvas mismatch: ${file}`);
      report.hats[hat][speciesId][animation] = size;
      report.totals.pngFiles += 1;
    }
  }
}

const jsonPath = path.join(dist, 'VISUAL-AUDIT.json');
const mdPath = path.join(dist, 'VISUAL-AUDIT.md');
fs.writeFileSync(jsonPath, JSON.stringify(report, null, 2));
fs.writeFileSync(mdPath, `# GX-Pets-ARMY-Edition v2.0.0 · Auditoría visual\n\n- Estado: **correcto**\n- Especies auditadas: ${report.totals.species}\n- GIF obligatorios: ${report.totals.gifFiles}\n- Overlays de sombrero: ${report.totals.pngFiles}\n- Colores de cangrejo: ${report.totals.crabColors}\n- Gato retirado: confirmado\n\nTodos los recursos obligatorios existen y tienen dimensiones válidas.\n`);
console.log(JSON.stringify(report.totals, null, 2));
