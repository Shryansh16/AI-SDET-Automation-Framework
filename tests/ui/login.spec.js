const { test, expect } = require('../../framework/fixtures/fixtures');

test('valid login and logout', { tag: '@login' }, async ({ page, loginPage }) => {
  const email = process.env.TEST_EMAIL;
  const password = process.env.TEST_PASSWORD;
  test.skip(!process.env.BASE_URL || !email || !password, 'Set BASE_URL, TEST_EMAIL, and TEST_PASSWORD in .env to run starter login spec');

  await loginPage.navigate('/login');
  await loginPage.login(email, password);
  await expect(loginPage.logoutLink).toBeVisible();
  await loginPage.logout();
});
