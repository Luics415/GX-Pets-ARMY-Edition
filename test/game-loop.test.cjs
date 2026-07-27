const test = require('node:test');
const assert = require('node:assert/strict');
const { GameLoop } = require('../dist');

class ManualScheduler {
  constructor() { this.callbacks = new Map(); this.next = 1; }
  request(callback) { const id = this.next++; this.callbacks.set(id, callback); return id; }
  cancel(id) { this.callbacks.delete(id); }
  frame(timestamp) {
    const pending = [...this.callbacks.entries()];
    this.callbacks.clear();
    for (const [, callback] of pending) callback(timestamp);
  }
}

test('GameLoop schedules another frame after an update error', () => {
  const scheduler = new ManualScheduler();
  let updates = 0;
  let errors = 0;
  const loop = new GameLoop(scheduler, () => {
    updates += 1;
    if (updates === 1) throw new Error('test frame failure');
  }, { onError: () => { errors += 1; } });

  loop.start();
  scheduler.frame(0);
  assert.equal(errors, 1);
  assert.equal(loop.running, true);
  assert.equal(scheduler.callbacks.size, 1);

  scheduler.frame(16);
  assert.equal(updates, 2);
  assert.equal(scheduler.callbacks.size, 1);
  loop.stop();
});
