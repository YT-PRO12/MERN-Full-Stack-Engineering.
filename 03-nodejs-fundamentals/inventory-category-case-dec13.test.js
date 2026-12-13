import { test } from 'node:test';
import assert from 'node:assert/strict';
import { summarize } from './inventory.js';

test('category keys remain case-sensitive and insertion ordered', () => {
  const result = summarize([
    { category: 'Books', price: 10 },
    { category: 'books', price: 20 },
    { category: 'Books', price: 5 },
  ]);
  assert.deepEqual(
    [...result.entries()],
    [
      ['Books', { count: 2, value: 15 }],
      ['books', { count: 1, value: 20 }],
    ],
  );
});

test('special object property names remain ordinary Map categories', () => {
  const result = summarize([
    { category: '__proto__', price: 3 },
    { category: 'constructor', price: 4 },
    { category: 'toString', price: 5 },
  ]);
  assert.equal(result.get('__proto__').value, 3);
  assert.equal(result.get('constructor').value, 4);
  assert.equal(result.get('toString').value, 5);
});
