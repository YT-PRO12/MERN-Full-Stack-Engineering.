import { test } from 'node:test';
import assert from 'node:assert/strict';
import { summarize } from './inventory.js';

test('summarize does not reorder or annotate caller-owned rows', () => {
  const items = [
    { category: 'parts', price: 12 },
    { category: 'tools', price: 8 },
    { category: 'parts', price: 3 },
  ];
  const before = structuredClone(items);
  const result = summarize(items);
  assert.deepEqual(items, before);
  assert.deepEqual([...result.keys()], ['parts', 'tools']);
});

test('valid zero-price inventory is retained as a counted item', () => {
  const result = summarize([
    { category: 'spares', price: 0 },
    { category: 'spares', price: 0 },
  ]);
  assert.deepEqual(result.get('spares'), { count: 2, value: 0 });
});
