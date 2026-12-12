'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { totalsByCategory, lowStock, normalizeName } = require('../src/inventory');

const items = [
  { name: 'b', category: 'x', quantity: 2 },
  { name: 'a', category: 'x', quantity: 3 },
  { name: 'c', category: 'y', quantity: 50 },
];

test('totalsByCategory sums quantities per category', () => {
  assert.deepEqual(totalsByCategory(items), { x: 5, y: 50 });
});

test('totalsByCategory returns an empty object for no items', () => {
  assert.deepEqual(totalsByCategory([]), {});
});

test('lowStock filters below threshold and sorts by name', () => {
  assert.deepEqual(
    lowStock(items, 10).map((item) => item.name),
    ['a', 'b'],
  );
});

test('lowStock excludes items equal to the threshold', () => {
  assert.deepEqual(lowStock(items, 2), []);
});

test('normalizeName trims, collapses spaces and lowercases', () => {
  assert.equal(normalizeName('  Hex   BOLT '), 'hex bolt');
});
