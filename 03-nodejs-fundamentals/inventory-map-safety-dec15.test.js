import test from 'node:test';
import assert from 'node:assert/strict';
import { summarize } from './inventory.js';

test('category aggregation safely handles prototype-like names', () => {
  const result = summarize([
    { category: '__proto__', price: 5 },
    { category: 'constructor', price: 7 },
    { category: '__proto__', price: 3 },
  ]);
  assert.deepEqual(result.get('__proto__'), { count: 2, value: 8 });
  assert.deepEqual(result.get('constructor'), { count: 1, value: 7 });
  assert.equal(result.size, 2);
});

test('category values preserve exact case and whitespace policy', () => {
  const result = summarize([
    { category: 'Tools', price: 1 },
    { category: 'tools', price: 2 },
  ]);
  assert.equal(result.size, 2);
  assert.equal(result.get('Tools').value, 1);
  assert.equal(result.get('tools').value, 2);
});
