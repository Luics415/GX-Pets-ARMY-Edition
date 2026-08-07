const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const source = path.join(root, 'apps', 'opera-sidebar', 'src');
const read = (name) => fs.readFileSync(path.join(source, name), 'utf8');

test('top notification control uses the concert ticket presentation', () => {
  const html = read('sidebar.html');
  const button = html.match(/<button id="notificationButton"[\s\S]*?<\/button>/)?.[0] ?? '';

  assert.match(button, /class="icon-button ticket-button"/);
  assert.match(button, /title="Ticket" aria-label="Ticket"/);
  assert.match(button, /ticket-button__ticket/);
  assert.match(button, />TICKET</);
  assert.doesNotMatch(button, /🔔|notificaci[oó]n/i);
});

test('ticket artwork is pixel-styled without changing notification behavior', () => {
  const css = read('sidebar.css');
  const script = read('sidebar.js');

  assert.match(css, /\.ticket-button__ticket\s*\{/);
  assert.match(css, /image-rendering:\s*pixelated/);
  assert.match(css, /\.ticket-button__stub\s*\{/);
  assert.match(script, /notificationButton\.addEventListener\('click', triggerNotification\)/);
  assert.match(script, /currentTargetKind = 'notification'/);
  assert.match(script, /kind === 'notification' \? 5 : 3/);
});
