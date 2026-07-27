const {
    GxPetsEngine,
    SeededRandomSource,
    World,
    createBuiltInSpeciesCatalog,
} = require('../dist');

const engine = new GxPetsEngine({
    world: new World(420, 640, 18, 14),
    species: createBuiltInSpeciesCatalog(),
    random: new SeededRandomSource(2026),
});

engine.events.on('petStateChanged', ({ pet, from, to }) => {
    console.log(`${pet.species.emoji} ${pet.name}: ${from} -> ${to}`);
});

engine.spawn({ speciesId: 'dog', color: 'akita', name: 'Pixel', x: 20 });
engine.spawn({ speciesId: 'squirrel', color: 'gray', name: 'Acorn', x: 180 });

for (let elapsed = 0; elapsed < 30_000; elapsed += 100) {
    engine.update(100);
}

console.log('\nFinal snapshots:');
console.table(engine.renderSnapshots());
