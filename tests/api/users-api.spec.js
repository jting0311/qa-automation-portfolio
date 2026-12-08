const { test, expect } = require('@playwright/test');
const { DUMMYJSON_CONFIG } = require('../../test-data/users');

const BASE_URL = DUMMYJSON_CONFIG.baseURL;

test.describe('Users API - DummyJSON', () => {
  test('API-USER-01: GET all users returns 200 and user array', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/users`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(Array.isArray(body.users)).toBe(true);
    expect(body.users.length).toBeGreaterThan(0);

    const user = body.users[0];
    expect(user).toHaveProperty('id');
    expect(user).toHaveProperty('firstName');
    expect(user).toHaveProperty('lastName');
    expect(user).toHaveProperty('email');
    expect(user).toHaveProperty('username');
  });

  test('API-USER-02: GET user by valid ID returns expected user profile', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/users/1`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.id).toBe(1);
    expect(typeof body.firstName).toBe('string');
    expect(typeof body.email).toBe('string');
    expect(body.email).toContain('@');
  });

  test('API-USER-03: GET user by invalid ID returns 404', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/users/999999`);
    expect(response.status()).toBe(404);

    const body = await response.json();
    expect(body).toHaveProperty('message');
  });
});
