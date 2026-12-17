import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createProductApp } from './app.js';

test('unsupported DELETE method leaves the product collection unchanged', async () => {
  const app = createProductApp();
  const created = await request(app)
    .post('/api/products')
    .send({ name: 'Notebook', price: 20 })
    .expect(201);
  await request(app).delete(`/api/products/${created.body.item.id}`).expect(404);
  const response = await request(app).get('/api/products').expect(200);
  assert.equal(response.body.items.length, 1);
  assert.equal(response.body.items[0].id, created.body.item.id);
});

test('unsupported PATCH and PUT requests do not create new products', async () => {
  const app = createProductApp();
  await request(app).patch('/api/products/unknown').send({ name: 'Changed', price: 1 }).expect(404);
  await request(app).put('/api/products/unknown').send({ name: 'Changed', price: 1 }).expect(404);
  assert.deepEqual((await request(app).get('/api/products')).body.items, []);
});
