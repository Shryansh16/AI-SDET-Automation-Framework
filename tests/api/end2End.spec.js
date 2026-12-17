const { test, expect } = require('../../framework/fixtures/fixtures');
const { generateUser } = require('../../framework/data/testData');

test.describe.serial('User lifecycle E2E flow', { tag: '@regressionE2EApi' }, () => {
  let user;

  test.beforeAll(() => {
    user = generateUser();
  });

  test.beforeEach(() => {
    test.skip(!process.env.BASE_URL, 'Set BASE_URL in .env to run starter API E2E spec');
  });

  test('create user', async ({ userApi }) => {
    const response = await userApi.createUser(user);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.responseCode).toBe(201);
  });

  test('update user', async ({ userApi }) => {
    user = { ...generateUser(), email: user.email, password: user.password };
    const response = await userApi.updateUser(user);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.responseCode).toBe(200);
  });

  test('delete user', async ({ userApi }) => {
    const response = await userApi.deleteUser({ email: user.email, password: user.password });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.responseCode).toBe(200);
  });
});
