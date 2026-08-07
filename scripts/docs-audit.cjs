const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const ignoredDirectories = new Set(['.git', 'node_modules', 'dist']);
const markdownFiles = [];

function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (ignoredDirectories.has(entry.name)) continue;
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(absolute);
    else if (entry.isFile() && entry.name.endsWith('.md')) markdownFiles.push(absolute);
  }
}

walk(root);

const broken = [];
const linkPattern = /!??\[[^\]]*\]\(([^)]+)\)/g;
for (const file of markdownFiles) {
  const text = fs.readFileSync(file, 'utf8');
  for (const match of text.matchAll(linkPattern)) {
    let target = match[1].trim();
    if (target.startsWith('<') && target.endsWith('>')) target = target.slice(1, -1);
    if (!target || /^(?:https?:|mailto:|#)/i.test(target)) continue;
    target = target.split('#')[0].split('?')[0];
    if (!target) continue;
    const resolved = path.resolve(path.dirname(file), decodeURIComponent(target));
    if (!fs.existsSync(resolved)) {
      broken.push(`${path.relative(root, file)} -> ${match[1]}`);
    }
  }
}

assert.equal(broken.length, 0, `Broken documentation links:\n${broken.join('\n')}`);
assert.ok(markdownFiles.length >= 18, 'Expected the complete public documentation set.');
assert.ok(fs.existsSync(path.join(root, 'docs', 'MUSIC_AND_IOS.md')), 'Missing iOS music documentation.');

console.log(JSON.stringify({ ok: true, markdownFiles: markdownFiles.length, brokenLinks: broken.length }, null, 2));
