const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const source = path.resolve(__dirname, '..', 'apps', 'opera-sidebar', 'src');

test('v0.11.0 sidebar preserves identity and adds collection controls', () => {
    const html = fs.readFileSync(path.join(source, 'sidebar.html'), 'utf8');
    const js = fs.readFileSync(path.join(source, 'sidebar.js'), 'utf8');
    for (const id of [
        'randomNameButton',
        'personalitySelect',
        'friendshipBadge',
        'statDays',
        'statHellos',
        'statBalls',
        'statSocial',
        'statFavoriteToy',
        'statBestFriend',
        'socialInteractionsToggle',
        'dailyBonusCard',
        'collectionSummary',
        'collectionGrid',
        'weatherCityInput',
        'connectWeatherButton',
    ]) {
        assert.match(html, new RegExp(`id="${id}"`));
        assert.match(js, new RegExp(id));
    }
    assert.match(html, /Opera GX Sidebar v2\.0\.0/);
    assert.match(js, /version: 7/);
    assert.match(js, /new GX\.PetProfileSystem/);
    assert.match(js, /new GX\.PetSocialSystem/);
});

test('v0.11.0 backup importer accepts the product state version', () => {
    const background = fs.readFileSync(path.join(source, 'background.js'), 'utf8');
    assert.match(background, /\[1, 2, 3, 4, 5, 6, 7\]\.includes\(productState\.version\)/);
});


test('manual day phase and season overrides are reapplied after every renderer frame', () => {
    const js = fs.readFileSync(path.join(source, 'sidebar.js'), 'utf8');
    const start = js.indexOf('function applyEnvironmentVisuals');
    const end = js.indexOf('function resizeWorld', start);
    const body = js.slice(start, end);
    const dayWrite = body.indexOf('elements.scene.dataset.dayPhase = phase');
    const seasonWrite = body.indexOf('elements.scene.dataset.season = season');
    const unchangedGuard = body.indexOf('if (!force && visualKey === lastEnvironmentVisualKey) return');
    assert.ok(dayWrite >= 0 && seasonWrite >= 0 && unchangedGuard >= 0);
    assert.ok(dayWrite < unchangedGuard, 'day phase must be reapplied before the unchanged-key guard');
    assert.ok(seasonWrite < unchangedGuard, 'season must be reapplied before the unchanged-key guard');
});

test('ARMY Edition exposes six shop categories and preserves manual environment overrides', () => {
    const html = fs.readFileSync(path.join(source, 'sidebar.html'), 'utf8');
    const js = fs.readFileSync(path.join(source, 'sidebar.js'), 'utf8');
    for (const tab of ['hats', 'accessories', 'toys', 'scenes', 'effects', 'discs']) {
        assert.match(html, new RegExp(`data-shop-tab="${tab}"`));
    }
    assert.match(html, /value="real">Real por ciudad/);
    assert.match(js, /settings\.activeScene/);
    assert.match(js, /settings\.activeEffect/);
    assert.match(js, /refreshRealWeather/);
});
