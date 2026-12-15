import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { loadInventory } from './inventory.js';

test('loadInventory reads valid JSON records without changing their values', async () => {
  const folder = await mkdtemp(join(tmpdir(), 'inventory-'));
  try {
    const path = join(folder, 'inventory.json');
    const rows = [
      { category: 'books', price: 120 },
      { category: 'stationery', price: 25 },
    ];
    await writeFile(path, JSON.stringify(rows), 'utf8');
    assert.deepEqual(await loadInventory(path), rows);
  } finally {
    await rm(folder, { recursive: true, force: true });
  }
});

test('loadInventory rejects malformed JSON instead of returning a partial list', async () => {
  const folder = await mkdtemp(join(tmpdir(), 'inventory-'));
  try {
    const path = join(folder, 'broken.json');
    await writeFile(path, '[{"category":"books"},', 'utf8');
    await assert.rejects(loadInventory(path), SyntaxError);
  } finally {
    await rm(folder, { recursive: true, force: true });
  }
});
