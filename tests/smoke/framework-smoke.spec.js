const { test, expect } = require('../../framework/fixtures/fixtures');
const { generateUser, uniqueId } = require('../../framework/data/testData');
const { CleanupRegistry } = require('../../framework/cleanup/CleanupRegistry');

test.describe('Framework Smoke Verification', { tag: '@smoke' }, () => {
  test('generates unique isolated user payloads via Faker', async () => {
    const userA = generateUser();
    const userB = generateUser();

    expect(userA.email).not.toBe(userB.email);
    expect(userA.password).toContain('@123');
    expect(uniqueId('exam')).toMatch(/^exam_\d+_[a-z0-9]{6}$/);
  });

  test('executes CleanupRegistry teardown in reverse LIFO order', async () => {
    const executionOrder = [];
    const registry = new CleanupRegistry();

    registry.register('parent-user', async () => executionOrder.push('parent-user'));
    registry.register('child-attempt', async () => executionOrder.push('child-attempt'));

    await registry.cleanupAll();
    expect(executionOrder).toEqual(['child-attempt', 'parent-user']);
  });

  test('validates LoginPage POM locators against rendered DOM', async ({ page, loginPage, cleanupRegistry }) => {
    let cleaned = false;
    cleanupRegistry.register('smoke-dom-state', async () => {
      cleaned = true;
    });

    await page.setContent(`
      <main>
        <form>
          <input data-qa="login-email" type="email" />
          <input data-qa="login-password" type="password" />
          <button type="button">Login</button>
        </form>
        <a href="/logout" style="display:none">Logout</a>
      </main>
      <script>
        document.querySelector('button').addEventListener('click', () => {
          document.querySelector('a[href="/logout"]').style.display = 'inline';
        });
      </script>
    `);

    const user = generateUser();
    await loginPage.login(user.email, user.password);

    await expect(loginPage.emailInput).toHaveValue(user.email);
    await expect(loginPage.logoutLink).toBeVisible();
    expect(cleaned).toBe(false);
  });
});
