const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const source = path.resolve(__dirname, '..', 'apps', 'opera-sidebar', 'src');
const read = (name) => fs.readFileSync(path.join(source, name), 'utf8');

test('v0.12.0 includes dedicated art layers for the three polished outdoor scenes', () => {
  const html = read('sidebar.html');
  const css = read('sidebar.css');
  for (const className of ['rooftop-world', 'forest-world', 'gx-city-world']) {
    assert.match(html, new RegExp(`class="${className}"`));
    assert.match(css, new RegExp(`\\.${className}`));
  }
  assert.match(html, /Opera GX Sidebar v1\.0\.0/);
});

test('rooftop responds to weather with puddles, fog depth and snow accumulation', () => {
  const css = read('sidebar.css');
  assert.match(css, /data-scene="rooftop"\]\[data-weather="rain"\] \.rooftop-world__puddles/);
  assert.match(css, /data-scene="rooftop"\]\[data-weather="fog"\] \.rooftop-world__skyline--far/);
  assert.match(css, /data-scene="rooftop"\]\[data-weather="snow"\] \.rooftop-world__rail::before/);
});

test('enchanted forest has seasonal canopy, nocturnal fireflies and protected low-detail mode', () => {
  const css = read('sidebar.css');
  assert.match(css, /data-season="autumn"\] \.forest-world__canopy--near/);
  assert.match(css, /data-day-phase="night"\] \.forest-world__fireflies/);
  assert.match(css, /data-intensity="low"\]\[data-scene="forest"\] \.forest-world__fireflies/);
});

test('GX City renders rain reflections and keeps manual environment selectors untouched', () => {
  const css = read('sidebar.css');
  const js = read('sidebar.js');
  assert.match(css, /data-scene="gx-city"\]\[data-weather="rain"\] \.gx-city-world__reflections/);
  assert.match(css, /data-scene="gx-city"\]\[data-day-phase="day"\] \.gx-city-world__sign/);
  assert.match(js, /elements\.dayPhaseSelect\.value = settings\.dayPhase/);
  assert.match(js, /elements\.seasonSelect\.value = settings\.season/);
});

test('cozy room and the v0.11.1 asset fallback remain present', () => {
  const html = read('sidebar.html');
  const css = read('sidebar.css');
  const renderer = fs.readFileSync(path.resolve(__dirname, '..', 'src', 'renderer', 'dom-gif-renderer.ts'), 'utf8');
  assert.match(html, /class="cozy-room"/);
  assert.match(css, /data-scene="cozy"\]\[data-weather="rain"\] \.cozy-room__outside--rain/);
  assert.match(renderer, /dataset\.assetFallback/);
});
