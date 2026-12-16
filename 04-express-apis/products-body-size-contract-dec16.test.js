import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createProductApp } from './app.js';

test('rejects JSON bodies above the configured 8 KiB parser limit', async () => {
  const body = JSON.stringify({ name: 'x'.repeat(9000), price: 1 });
  const response = await request(createProductApp())
    .post('/api/products')
    .set('Content-Type', 'application/json')
    .send(body)
    .expect(413);
  assert.deepEqual(response.body, { error: 'Request body is too large' });
});

test('does not create a product after an oversized request is rejected', async () => {
  const app = createProductApp();
  await request(app)
    .post('/api/products')
    .set('Content-Type', 'application/json')
    .send(JSON.stringify({ name: 'x'.repeat(9000), price: 1 }))
    .expect(413);
  assert.deepEqual((await request(app).get('/api/products').expect(200)).body.items, []);
});
