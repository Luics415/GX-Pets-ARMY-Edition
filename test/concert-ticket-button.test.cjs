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

test('notification target and feedback share the ticket presentation', () => {
  const css = read('sidebar.css');
  const script = read('sidebar.js');
  const trigger = script.match(/function triggerNotification\(\) \{[\s\S]*?\n    \}/)?.[0] ?? '';

  assert.match(trigger, /icon: '✦', label: 'Ticket', catchMessage: '¡Ticket atrapado!', variant: 'ticket'/);
  assert.doesNotMatch(trigger, /🔔|Notificaci[oó]n/);
  assert.match(css, /\.activity-target\[data-variant="ticket"\]\s*\{/);
  assert.match(css, /\.activity-target\[data-variant="ticket"\]::after\s*\{/);
  assert.match(script, /kind === 'notification' \? '🎟️' : '✨'/);
});
