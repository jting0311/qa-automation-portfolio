const { test, expect } = require('@playwright/test');
const { DUMMYJSON_CONFIG } = require('../../test-data/users');

const BASE_URL = DUMMYJSON_CONFIG.baseURL;

test.describe('Products API - DummyJSON', () => {
  test('API-PROD-01: GET all products returns 200 and valid list structure', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/products`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(Array.isArray(body.products)).toBe(true);
    expect(body.products.length).toBeGreaterThan(0);
    expect(typeof body.total).toBe('number');

    const first = body.products[0];
    expect(first).toHaveProperty('id');
    expect(first).toHaveProperty('title');
    expect(first).toHaveProperty('price');
    expect(first).toHaveProperty('category');
  });

  test('API-PROD-02: GET product by valid ID returns expected product fields', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/products/1`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.id).toBe(1);
    expect(typeof body.title).toBe('string');
    expect(typeof body.price).toBe('number');
    expect(body.price).toBeGreaterThan(0);
  });

  test('API-PROD-03: GET product with invalid ID returns 404', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/products/999999`);
    expect(response.status()).toBe(404);

    const body = await response.json();
    expect(body).toHaveProperty('message');
  });

  test('API-PROD-04: Search products returns matching results', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/products/search`, {
      params: { q: 'phone' },
    });
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(Array.isArray(body.products)).toBe(true);
    expect(body.products.length).toBeGreaterThan(0);
  });

  test('API-PROD-05: POST /products/add simulates creating a product (non-persistent)', async ({ request }) => {
    // Note: Per DummyJSON docs, POST simulates creation and does not persist to server state.
    const payload = {
      title: 'Playwright QA Test Product',
      price: 49.99,
      category: 'electronics',
    };

    const response = await request.post(`${BASE_URL}/products/add`, {
      data: payload,
    });
    expect([200, 201]).toContain(response.status());

    const body = await response.json();
    expect(body).toHaveProperty('id');
    expect(body.title).toBe(payload.title);
    expect(body.price).toBe(payload.price);
  });

  test('API-PROD-06: PUT /products/1 simulates updating a product (non-persistent)', async ({ request }) => {
    // Note: Per DummyJSON docs, PUT returns a simulated updated object without persisting.
    const response = await request.put(`${BASE_URL}/products/1`, {
      data: { title: 'Updated QA Product Title' },
    });
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.id).toBe(1);
    expect(body.title).toBe('Updated QA Product Title');
  });

  test('API-PROD-07: DELETE /products/1 simulates deleting a product (non-persistent)', async ({ request }) => {
    // Note: Per DummyJSON docs, DELETE returns isDeleted=true as a simulated response.
    const response = await request.delete(`${BASE_URL}/products/1`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.id).toBe(1);
    expect(body.isDeleted).toBe(true);
    expect(body).toHaveProperty('deletedOn');
  });
});
