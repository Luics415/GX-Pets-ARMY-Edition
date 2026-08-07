const test = require('node:test');
const assert = require('node:assert/strict');
const { DomGifRenderer } = require('../dist');

function createSnapshot() {
  return {
    id: 'pet-1',
    name: 'Test',
    speciesId: 'dog',
    color: 'red',
    size: 'medium',
    width: 55,
    x: 0,
    bottom: 18,
    animation: 'run',
    direction: 'right',
    state: 'run-right'
  };
}

test('renderer does not spin Promise retries while the current GIF is loading', async () => {
  const currentUrl = 'pet-run.gif';
  const referenceUrl = 'pet-idle.gif';
  const renderer = new DomGifRenderer(
    { style: {}, dataset: {} },
    {
      resolvePet: () => currentUrl,
      resolveReferencePet: () => referenceUrl
    },
    { scaleMode: 'constant-pixel-density' }
  );

  renderer.dimensions.set(referenceUrl, { width: 100, height: 80 });
  let preloadCalls = 0;
  renderer.ensureDimensions = async () => {
    preloadCalls += 1;
    return { width: 100, height: 80 };
  };

  const elements = {
    root: { style: {}, dataset: {} },
    sprite: {
      style: {},
      complete: false,
      naturalWidth: 0,
      naturalHeight: 0
    },
    speech: { style: {} },
    hat: { style: {} },
    currentSpriteUrl: currentUrl,
    currentHatUrl: undefined,
    latestSnapshot: createSnapshot()
  };

  renderer.applySpriteLayout(elements, createSnapshot());
  await Promise.resolve();
  await Promise.resolve();

  assert.equal(preloadCalls, 0);
  assert.equal(elements.sprite.style.objectFit, 'contain');
});

test('renderer redirects a failed optional animation to the idle reference', () => {
  const missingUrl = 'crab-red-lie.gif';
  const idleUrl = 'crab-red-idle.gif';
  const renderer = new DomGifRenderer(
    { style: {}, dataset: {} },
    {
      resolvePet: () => missingUrl,
      resolveReferencePet: () => idleUrl
    }
  );

  const snapshot = {
    ...createSnapshot(),
    speciesId: 'crab',
    color: 'red',
    animation: 'lie',
    state: 'lie'
  };
  const elements = {
    root: { style: {}, dataset: {} },
    sprite: { style: {}, complete: false, naturalWidth: 0, naturalHeight: 0, src: '', alt: '' },
    speech: { style: {}, textContent: '' },
    hat: { style: {}, src: '' },
    hand: { style: {}, src: '' },
    currentSpriteUrl: undefined,
    currentHatUrl: undefined,
    currentHandUrl: undefined,
    latestSnapshot: snapshot
  };

  renderer.pets.set(snapshot.id, elements);
  renderer.failedSpriteUrls.add(missingUrl);
  renderer.renderPet(snapshot);

  assert.equal(elements.currentSpriteUrl, idleUrl);
  assert.equal(elements.sprite.src, idleUrl);
  assert.equal(elements.root.dataset.assetFallback, 'idle');
});

test('handheld accessories switch sides with the pet direction', () => {
  const renderer = new DomGifRenderer(
    { style: {}, dataset: {} },
    { resolvePet: () => 'dog.gif' }
  );
  const elements = { hand: { style: {} } };
  renderer.syncHandLayout(elements, { ...createSnapshot(), direction: 'right' });
  assert.equal(elements.hand.style.width, '19px');
  assert.equal(elements.hand.style.left, '82%');
  assert.match(elements.hand.style.transform, /scaleX\(1\)/);
  renderer.syncHandLayout(elements, { ...createSnapshot(), direction: 'left' });
  assert.equal(elements.hand.style.left, '18%');
  assert.match(elements.hand.style.transform, /scaleX\(-1\)/);
});
