/**
 * Centralized test data for SauceDemo UI tests and DummyJSON API tests.
 * Uses publicly documented demo/practice accounts only.
 */

const SAUCEDEMO_USERS = {
  standard: {
    username: 'standard_user',
    password: 'secret_sauce',
  },
  lockedOut: {
    username: 'locked_out_user',
    password: 'secret_sauce',
  },
  invalidUsername: {
    username: 'invalid_user_999',
    password: 'secret_sauce',
  },
  invalidPassword: {
    username: 'standard_user',
    password: 'wrong_password',
  },
};

const CHECKOUT_CUSTOMER = {
  valid: {
    firstName: 'Jing Ting',
    lastName: 'Eng',
    postalCode: '31900',
  },
};

const DUMMYJSON_CONFIG = {
  baseURL: 'https://dummyjson.com',
  // Documented DummyJSON demo credentials (https://dummyjson.com/docs/auth)
  validAuth: {
    username: 'emilys',
    password: 'emilyspass',
  },
  invalidAuth: {
    username: 'emilys',
    password: 'wrong_password_123',
  },
};

module.exports = {
  SAUCEDEMO_USERS,
  CHECKOUT_CUSTOMER,
  DUMMYJSON_CONFIG,
};
