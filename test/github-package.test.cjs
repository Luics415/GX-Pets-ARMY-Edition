const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

test('GitHub package contains governance, CI and release documentation', () => {
  for (const file of [
    'README.md', 'CHANGELOG.md', 'CREDITS.md', 'CONTRIBUTING.md',
    'CODE_OF_CONDUCT.md', 'SECURITY.md', 'PRIVACY.md',
    '.github/workflows/ci.yml', '.github/pull_request_template.md',
    'docs/GITHUB_PUBLISHING.md', 'docs/RELEASE_PROCESS.md'
  ]) assert.ok(fs.existsSync(path.join(root, file)), file);
});

test('credits explicitly recognize the requested project contributors', () => {
  const credits = read('CREDITS.md');
  assert.match(credits, /Luics415/);
  assert.match(credits, /Sol/);
  assert.match(credits, /ChatGPT-5\.6/);
  assert.match(credits, /Anthony Shaw/);
  assert.match(credits, /Marc Duiker/);
});

test('history documents every public iteration through 1.0', () => {
  const versions = fs.readdirSync(path.join(root, 'docs', 'history', 'versions'));
  for (const file of [
    'v0.1.0.md','v0.3.2.md','v0.8.1.md','v0.13.0.md',
    'v0.16.0-rc1.md','v0.17.2-hotfix.md','v1.0.0.md'
  ]) assert.ok(versions.includes(file), file);
  assert.ok(versions.length >= 28, `only ${versions.length} version documents`);
});
