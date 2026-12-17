import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createProductApp } from './app.js';

test('unsupported JSON charset returns 415 with a safe response', async () => {
  const response = await request(createProductApp())
    .post('/api/products')
    .set('Content-Type', 'application/json; charset=utf-16')
    .send('{"name":"Book","price":10}')
    .expect(415);
  assert.deepEqual(response.body, { error: 'Request encoding is not supported' });
});
