const { test, expect } = require('@playwright/test');
const { DUMMYJSON_CONFIG } = require('../../test-data/users');

const BASE_URL = DUMMYJSON_CONFIG.baseURL;

test.describe('Authentication API - DummyJSON', () => {
  test('API-AUTH-01: Valid login with documented demo credentials returns accessToken', async ({ request }) => {
    const response = await request.post(`${BASE_URL}/auth/login`, {
      data: {
        username: DUMMYJSON_CONFIG.validAuth.username,
        password: DUMMYJSON_CONFIG.validAuth.password,
        expiresInMins: 30,
      },
    });
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.username).toBe(DUMMYJSON_CONFIG.validAuth.username);
    expect(typeof body.accessToken).toBe('string');
    expect(body.accessToken.length).toBeGreaterThan(10);
    expect(body).toHaveProperty('refreshToken');
    expect(body).toHaveProperty('email');
  });

  test('API-AUTH-02: Invalid credentials return 400 error response', async ({ request }) => {
    const response = await request.post(`${BASE_URL}/auth/login`, {
      data: {
        username: DUMMYJSON_CONFIG.invalidAuth.username,
        password: DUMMYJSON_CONFIG.invalidAuth.password,
      },
    });
    expect(response.status()).toBe(400);

    const body = await response.json();
    expect(body).toHaveProperty('message');
  });

  test('API-AUTH-03: Authenticated /auth/me endpoint validates bearer token', async ({ request }) => {
    const loginRes = await request.post(`${BASE_URL}/auth/login`, {
      data: {
        username: DUMMYJSON_CONFIG.validAuth.username,
        password: DUMMYJSON_CONFIG.validAuth.password,
      },
    });
    expect(loginRes.status()).toBe(200);
    const { accessToken } = await loginRes.json();

    const meRes = await request.get(`${BASE_URL}/auth/me`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
    expect(meRes.status()).toBe(200);

    const meBody = await meRes.json();
    expect(meBody.username).toBe(DUMMYJSON_CONFIG.validAuth.username);
    expect(meBody).toHaveProperty('id');
  });
});
