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
  assert.match(html, /Opera GX Sidebar v2\.0\.0/);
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

test('purple room is a purchasable protected interior with dedicated layered art', () => {
  const html = read('sidebar.html');
  const css = read('sidebar.css');
  const js = read('sidebar.js');
  assert.match(html, /class="purple-room"/);
  assert.match(html, /purple-room__records/);
  assert.match(html, /purple-room__light-stick/);
  assert.match(html, /purple-room__light-stick--four/);
  assert.match(html, /purple-room__display-shelf/);
  assert.match(html, /purple-room__pixel-logo/);
  assert.match(js, /'purple-room': \{ icon: '💜', name: 'Habitación violeta' \}/);
  assert.match(js, /'purple-room': \{ id: 'interior'/);
  assert.match(js, /id: 'scene-purple-room'.+price: 95.+assetKey: 'purple-room'/);
  assert.match(css, /data-scene="purple-room"\] \.purple-room \{ display: block; \}/);
  assert.match(css, /data-scene="purple-room"\]\[data-weather="rain"\] \.purple-room__outside--rain/);
  assert.match(css, /data-scene="purple-room"\]\[data-weather="snow"\] \.purple-room__outside--snow/);
  assert.match(css, /data-scene="purple-room"\]\[data-weather="fog"\] \.purple-room__outside--fog/);
  assert.match(css, /data-reduced-motion="true"\] \.purple-room__lights i/);
  assert.match(css, /\.purple-room__pixel-mark i:first-child/);
  assert.match(css, /\.purple-room__shelf-star/);
});

test('ARMY stadium is a purchasable live venue with protected performance effects', () => {
  const html = read('sidebar.html');
  const css = read('sidebar.css');
  const js = read('sidebar.js');
  assert.match(html, /class="army-stadium"/);
  assert.match(html, /army-stadium__stage/);
  assert.match(html, /army-stadium__crowd/);
  assert.match(html, /army-stadium__spotlights/);
  assert.match(html, /army-stadium__hero/);
  assert.match(html, /army-stadium__scoreboard/);
  assert.match(html, /army-stadium__army-mark/);
  assert.match(js, /'army-stadium': \{ icon: '🏟️', name: 'Estadio ARMY' \}/);
  assert.match(js, /'army-stadium': \{ id: 'venue'/);
  assert.match(js, /id: 'scene-army-stadium'.+price: 140.+assetKey: 'army-stadium'/);
  assert.match(css, /data-scene="army-stadium"\] \.army-stadium \{ display: block; \}/);
  assert.match(css, /data-reduced-motion="true"\] \.army-stadium__crowd/);
  assert.match(css, /data-runtime-performance="constrained"\] \.army-stadium__confetti/);
});

test('ARMY Edition shop includes four original pixel-art handheld concert beacons', () => {
  const html = read('sidebar.html');
  const js = read('sidebar.js');
  const renderer = fs.readFileSync(path.resolve(__dirname, '..', 'src', 'renderer', 'dom-gif-renderer.ts'), 'utf8');
  assert.match(html, /data-shop-tab="accessories"/);
  assert.match(renderer, /snapshot\.cosmetics\?\.handId/);
  assert.match(renderer, /syncHandLayout/);
  for (const assetKey of ['violet-beacon-v1','prism-beacon-v2','dual-orbit-v3','aurora-orbit-v4']) {
    assert.match(js, new RegExp(`id: 'hat-${assetKey}'.+slot: 'hand'.+assetKey: '${assetKey}'`));
  }
});

test('each scene owns a dedicated ambient disc outside the shop', () => {
  const html = read('sidebar.html');
  const css = read('sidebar.css');
  const js = read('sidebar.js');
  const sceneDiscs = {
    'park-live': 'ambient-park', 'violet-city': 'violet-city', 'spring-leaf': 'spring-leaf',
    'pink-dawn': 'pink-dawn', 'violet-moon': 'violet-moon', starlight: 'starlight', 'pearl-aurora': 'pearl-aurora'
  };
  for (const [assetKey, fileName] of Object.entries(sceneDiscs)) {
    assert.match(js, new RegExp(`['"]?${assetKey}['"]?`));
    assert.match(css, new RegExp(`assets/discs/${fileName}\\.png`));
  }
  assert.match(js, /park: 'park-live'/);
  assert.match(js, /rooftop: 'violet-city'/);
  assert.match(js, /'purple-room': 'violet-moon'/);
  assert.doesNotMatch(js, /id: 'music-violet-moon'/);
  assert.match(html, /id="musicLibrary"/);
  assert.match(html, /id="musicLibraryCount"/);
  assert.doesNotMatch(html, /id="musicAmbientButton"/);
  assert.match(js, /function renderMusicLibrary/);
});

test('shop contains ten separate unlockable song discs and inventory controls', () => {
  const html = read('sidebar.html');
  const css = read('sidebar.css');
  const js = read('sidebar.js');
  const songKeys = [
    'anpanman','21st-century-girl','coffee','home','wings',
    'mikrokosmos','make-it-right','two-three','house-of-cards','hooligan'
  ];
  assert.match(html, /data-shop-tab="discs"/);
  assert.match(html, /data-inventory-tab="discs"/);
  assert.match(html, />Inventario</);
  assert.match(js, /function equipInventoryItem/);
  for (const assetKey of songKeys) {
    assert.match(js, new RegExp(`id: 'music-${assetKey}'.+slot: 'music'.+assetKey: '${assetKey}'`));
    assert.match(css, new RegExp(`assets/discs/unlockable/${assetKey}\\.png`));
    assert.equal(fs.existsSync(path.join(source, 'assets', 'discs', 'unlockable', `${assetKey}.png`)), true);
  }
});

test('community events rotate through fourteen offline experiences', () => {
  const html = read('sidebar.html');
  const css = read('sidebar.css');
  const js = read('sidebar.js');
  const eventBlock = js.match(/const COMMUNITY_EVENTS = Object\.freeze\(\[([\s\S]*?)\]\);/);
  assert.ok(eventBlock, 'community event catalog must exist');
  assert.equal((eventBlock[1].match(/\{ id:/g) || []).length, 14);
  assert.match(html, /data-panel-tab="events"/);
  assert.match(html, /id="communityEventJoinButton"/);
  assert.match(html, /id="communityEventUpcoming"/);
  assert.match(html, /id="communityEventCycle"/);
  assert.match(js, /function communityEventForDate/);
  assert.match(js, /function joinCommunityEvent/);
  assert.match(js, /profile\.earn\(event\.rewardCoins\)/);
  assert.match(css, /\.community-event-layer/);
  assert.match(css, /data-reduced-motion="true"\] \.community-event-layer/);
});

test('offline music player loops seven original scene tracks and persists its controls', () => {
  const html = read('sidebar.html');
  const css = read('sidebar.css');
  const js = read('sidebar.js');
  const trackFiles = [
    'ambient-park.wav','ambient-rooftop.wav','ambient-forest.wav','ambient-cozy.wav',
    'violet-moon.wav','ambient-stadium.wav','ambient-gx-city.wav'
  ];

  assert.match(html, /id="musicAudio"[^>]+loop/);
  assert.match(html, /id="musicToggleButton"/);
  assert.match(html, /id="musicVolumeRange"/);
  assert.match(js, /file: 'violet-moon\.wav'/);
  assert.match(js, /selectedDisc: 'park-live'/);
  assert.match(js, /musicMode: 'ambient'/);
  assert.match(js, /musicEnabled: true/);
  assert.match(js, /musicVolume: 0\.32/);
  assert.match(js, /elements\.musicAudio\.loop = true/);
  assert.match(js, /applyMusicSelection\(\{ autoplay: settings\.musicEnabled \}\)/);
  assert.match(css, /music-player\[data-state="playing"\]/);
  assert.match(css, /music-player\[data-reduced-motion="true"\]/);
  for (const file of trackFiles) {
    const wav = fs.readFileSync(path.join(source, 'assets', 'audio', file));
    assert.equal(wav.toString('ascii', 0, 4), 'RIFF');
    assert.equal(wav.toString('ascii', 8, 12), 'WAVE');
    assert.equal(wav.readUInt16LE(22), 1);
    assert.equal(wav.readUInt32LE(24), 22050);
    assert.ok(wav.length > 2_000_000);
  }
});
