const test = require('node:test');
const assert = require('node:assert/strict');

const GX = require('../dist/index.js');

test('collection catalog summarizes owned items by category', () => {
  const profile = new GX.PlayerProfile();
  profile.grantItem('toy-tennis');
  profile.grantItem('scene-park');
  profile.grantItem('music-violet-moon');
  profile.grantItem('hand-violet-beacon');
  const catalog = new GX.CollectionCatalog([
    { id: 'toy-tennis', name: 'Pelota', category: 'toy' },
    { id: 'toy-yarn', name: 'Ovillo', category: 'toy' },
    { id: 'scene-park', name: 'Parque', category: 'scene' },
    { id: 'effect-paws', name: 'Huellas', category: 'effect' },
    { id: 'music-violet-moon', name: 'Luna violeta', category: 'music' },
    { id: 'hand-violet-beacon', name: 'Faro violeta', category: 'hand' },
  ]);
  const progress = catalog.progress(profile);
  assert.equal(progress.owned, 4);
  assert.equal(progress.total, 6);
  assert.equal(progress.completion, 4 / 6);
  assert.deepEqual(progress.categories.find((entry) => entry.category === 'toy'), {
    category: 'toy', owned: 1, total: 2, completion: 0.5,
  });
  assert.deepEqual(progress.categories.find((entry) => entry.category === 'music'), {
    category: 'music', owned: 1, total: 1, completion: 1,
  });
  assert.deepEqual(progress.categories.find((entry) => entry.category === 'hand'), {
    category: 'hand', owned: 1, total: 1, completion: 1,
  });
});

test('Open-Meteo provider maps city and current weather without network', async () => {
  const responses = [
    { ok: true, json: async () => ({ results: [{ id: 1, name: 'Monterrey', latitude: 25.67, longitude: -100.31, country: 'México', country_code: 'MX', admin1: 'Nuevo León' }] }) },
    { ok: true, json: async () => ({ current: { time: '2026-07-26T14:00', temperature_2m: 31.5, weather_code: 95, cloud_cover: 90, precipitation: 3, rain: 3, snowfall: 0, is_day: 1 } }) },
  ];
  const fetcher = async () => responses.shift();
  const provider = new GX.OpenMeteoWeatherProvider({ fetcher });
  const [location] = await provider.searchCity('Monterrey');
  assert.equal(location.name, 'Monterrey');
  const current = await provider.getCurrent(location);
  assert.equal(current.kind, 'storm');
  assert.equal(current.temperatureC, 31.5);
  assert.equal(current.source, 'provider');
  assert.equal(current.isDay, true);
});

test('WMO mapping covers the visual weather categories', () => {
  assert.equal(GX.mapWmoWeatherCode(0), 'clear');
  assert.equal(GX.mapWmoWeatherCode(3), 'cloudy');
  assert.equal(GX.mapWmoWeatherCode(45), 'fog');
  assert.equal(GX.mapWmoWeatherCode(63), 'rain');
  assert.equal(GX.mapWmoWeatherCode(75), 'snow');
  assert.equal(GX.mapWmoWeatherCode(99), 'storm');
});
