const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const source = path.join(root, 'apps', 'opera-sidebar', 'src');
const readSource = (name) => fs.readFileSync(path.join(source, name), 'utf8');

test('seasonal art v2 exposes independent atmosphere layers and four motion languages', () => {
  const html = readSource('sidebar.html');
  const css = readSource('sidebar.css');

  assert.match(html, /season-atmosphere season-atmosphere--back/);
  assert.match(html, /season-atmosphere season-atmosphere--front/);

  const seasonalAnimations = {
    spring: 'season-petal-fall',
    summer: 'season-summer-mote',
    autumn: 'season-leaf-fall',
    winter: 'season-crystal-fall'
  };

  for (const [season, animation] of Object.entries(seasonalAnimations)) {
    assert.match(css, new RegExp(`data-season="${season}"[\\s\\S]{0,1000}${animation}`));
    assert.match(css, new RegExp(`@keyframes ${animation}`));
  }
});

test('all seven scenes contain tailored seasonal direction', () => {
  const css = readSource('sidebar.css');
  const scenes = ['park', 'rooftop', 'cozy', 'purple-room', 'forest', 'army-stadium', 'gx-city'];
  const seasons = ['spring', 'summer', 'autumn', 'winter'];

  for (const scene of scenes) {
    for (const season of seasons) {
      assert.match(
        css,
        new RegExp(`data-scene="${scene}"\\]\\[data-season="${season}"`),
        `Missing ${season} treatment for ${scene}`
      );
    }
  }
});

test('enchanted forest winter is a complete ecosystem rather than a color filter', () => {
  const css = readSource('sidebar.css');
  const winterForestContracts = [
    'forest-world__canopy--far',
    'forest-world__canopy--near',
    'forest-world__trunks--far',
    'forest-world__trunk',
    'forest-world__plants',
    'forest-world__stones',
    'forest-world__ground',
    'forest-world__foreground',
    'floor'
  ];

  for (const contract of winterForestContracts) {
    assert.match(
      css,
      new RegExp(`data-scene="forest"\\]\\[data-season="winter"\\] \\.${contract}`),
      `Missing winter forest contract: ${contract}`
    );
  }

  assert.match(css, /data-scene="forest"\]\[data-season="winter"\] \.forest-world__mushrooms \{ opacity:0; \}/);
  assert.match(css, /data-scene="forest"\]\[data-season="winter"\] \.forest-world__fireflies \{ opacity:0 !important; \}/);
});

test('seasonal preview and accessibility fallbacks do not persist debug state', () => {
  const css = readSource('sidebar.css');
  const js = readSource('sidebar.js');

  for (const parameter of ['previewScene', 'previewSeason', 'previewDay', 'previewWeather']) {
    assert.match(js, new RegExp(`queryParameters\\.get\\('${parameter}'\\)`));
  }

  assert.match(js, /const season = previewSeason \|\| \(settings\.season === 'auto'/);
  assert.match(css, /data-reduced-motion="true"\] \.season-atmosphere i/);
  assert.match(css, /data-runtime-performance="constrained"\] \.season-atmosphere i/);
  assert.match(css, /data-scene-profile="interior"\] \.season-decor,[\s\S]{0,100}data-scene="army-stadium"\] \.season-decor \{ display:none; \}/);
});

test('public documentation describes the seasonal and weather boundary', () => {
  const documentPath = path.join(root, 'docs', 'SEASONS_AND_WEATHER.md');
  const index = fs.readFileSync(path.join(root, 'docs', 'INDEX.md'), 'utf8');
  const document = fs.readFileSync(documentPath, 'utf8');

  assert.equal(fs.existsSync(documentPath), true);
  assert.match(index, /SEASONS_AND_WEATHER\.md/);
  assert.match(document, /estación.*clima.*independientes/i);
  assert.match(document, /Bosque encantado/);
  assert.match(document, /data-reduced-motion/);
});

test('autumn removes ground rings and adds scene-specific decoration with extra leaves', () => {
  const html = readSource('sidebar.html');
  const css = readSource('sidebar.css');

  assert.equal((html.match(/class="season-particle--autumn"/g) || []).length, 6);
  assert.match(css, /data-season="autumn"\] \.season-atmosphere--back::after \{ opacity:0; background:none; \}/);
  assert.match(html, /rooftop-world__autumn-lantern/);
  assert.match(css, /data-scene="rooftop"\]\[data-season="autumn"\] \.rooftop-world__autumn-lantern \{ display:block; \}/);
  assert.match(html, /gx-city-world__autumn-pumpkins/);
  assert.match(css, /data-scene="gx-city"\]\[data-season="autumn"\] \.gx-city-world__autumn-pumpkins \{ display:flex; \}/);
});

test('winter forest preserves the leafy canopy silhouette in white', () => {
  const css = readSource('sidebar.css');
  const far = css.match(/data-scene="forest"\]\[data-season="winter"\] \.forest-world__canopy--far \{([^}]+)\}/);
  const near = css.match(/data-scene="forest"\]\[data-season="winter"\] \.forest-world__canopy--near \{([^}]+)\}/);

  assert.ok(far);
  assert.ok(near);
  assert.match(far[1], /radial-gradient\(ellipse/);
  assert.match(near[1], /top:-19%;height:39%/);
  assert.match(near[1], /#f5fafb/);
  assert.doesNotMatch(far[1], /repeating-linear-gradient/);
  assert.doesNotMatch(near[1], /repeating-linear-gradient/);
});

test('GX City includes additional neon signs and subtle personal signatures', () => {
  const html = readSource('sidebar.html');
  const css = readSource('sidebar.css');

  for (const word of ['PETS', 'PLAY', 'MUSIC', 'LIVE', 'DREAM', 'LUICS', 'AZLYNN']) {
    assert.match(html, new RegExp(`>${word}<`));
  }
  assert.match(css, /gx-city-world__sign--luics,[\s\S]{0,100}gx-city-world__sign--azlynn \{ opacity:\.3 !important/);
});
