const test = require('node:test');
const assert = require('node:assert/strict');
const { BehaviorGraph, SeededRandomSource } = require('../dist');

test('legacy duplicate transitions become weights', () => {
    const graph = BehaviorGraph.fromLegacy({
        startingState: 'idle',
        sequenceStates: [{
            state: 'idle',
            possibleNextStates: ['walk', 'walk', 'sleep'],
        }],
    });
    const node = graph.getNode('idle');
    assert.deepEqual(node.transitions, [
        { to: 'walk', weight: 2 },
        { to: 'sleep', weight: 1 },
    ]);
});

test('weighted selection is deterministic with seeded random', () => {
    const graph = new BehaviorGraph('idle', [{
        state: 'idle',
        transitions: [{ to: 'walk', weight: 3 }, { to: 'sleep', weight: 1 }],
    }]);
    const random = new SeededRandomSource(42);
    const results = Array.from({ length: 10 }, () => graph.chooseNext(
        'idle', { hour: 12, hasActiveBall: false }, random,
    ));
    assert.deepEqual(results, [
        'walk', 'walk', 'walk', 'sleep', 'sleep',
        'walk', 'sleep', 'walk', 'walk', 'walk',
    ]);
});
