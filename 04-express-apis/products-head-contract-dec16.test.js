import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createProductApp } from './app.js';

test('HEAD on the collection mirrors GET metadata without a response body', async () => {
  const app = createProductApp();
  await request(app).post('/api/products').send({ name: 'Keyboard', price: 80 }).expect(201);
  const response = await request(app).head('/api/products').expect(200);
  assert.equal(response.text, undefined);
  assert.equal(response.headers['cache-control'], 'no-store');
  assert.equal(response.headers['x-powered-by'], undefined);
});

test('HEAD on an unknown product uses the same not-found status as GET', async () => {
  const app = createProductApp();
  await request(app).head('/api/products/missing').expect(404);
});
