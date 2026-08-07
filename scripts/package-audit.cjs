const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const source = path.join(root, 'apps', 'opera-sidebar', 'dist');
const manifest = JSON.parse(fs.readFileSync(path.join(source, 'manifest.json'), 'utf8'));
assert.equal(manifest.version, '2.0.0');
assert.equal(manifest.name, 'GX-Pets-ARMY-Edition');
assert.deepEqual(manifest.permissions, ['storage']);
assert.ok(Array.isArray(manifest.optional_permissions));

const html = fs.readFileSync(path.join(source, 'sidebar.html'), 'utf8');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
assert.equal(new Set(ids).size, ids.length, 'duplicate HTML id');

const requiredSpecies = ['dog','clippy','cockatiel','crab','mod','rocky','rubber-duck','snake','zappy'];
for (const species of requiredSpecies) {
  const dir = path.join(source, 'assets', 'pets', species);
  assert.ok(fs.existsSync(dir), `missing species directory: ${species}`);
  assert.ok(fs.readdirSync(dir).some((name) => name.endsWith('_idle_8fps.gif')), `missing idle GIF: ${species}`);
}
assert.equal(fs.existsSync(path.join(source, 'assets', 'pets', 'cat')), false, 'retired cat assets bundled');

for (const file of ['TESTING.md','KNOWN-ISSUES.md','RELEASE-NOTES.md','PRIVACY.md','INSTALL-OPERA-GX.md','diagnostics.html','background.js']) {
  assert.ok(fs.existsSync(path.join(source, file)), `missing release file: ${file}`);
}

const forbidden = ['__pycache__', '.DS_Store', 'node_modules'];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    assert.ok(!forbidden.includes(entry.name), `forbidden release entry: ${entry.name}`);
    if (entry.isDirectory()) walk(path.join(dir, entry.name));
  }
}
walk(source);

const privateAudioDirectory = path.join(source, 'assets', 'audio', 'unlockable');
assert.equal(fs.existsSync(privateAudioDirectory), false, 'private unlockable audio must not be bundled');
for (const file of ['web-app-manifest.json', 'service-worker.js', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png']) {
  assert.ok(fs.existsSync(path.join(source, file)), `missing PWA file: ${file}`);
}

console.log(JSON.stringify({ ok: true, version: manifest.version, ids: ids.length, species: requiredSpecies.length }, null, 2));
